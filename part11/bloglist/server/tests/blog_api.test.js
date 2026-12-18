const { test, after, beforeEach, describe } = require('node:test')
const assert = require('node:assert')
const mongoose = require('mongoose')
const supertest = require('supertest')
const bcrypt = require('bcryptjs')
const app = require('../app')
const helper = require('./test_helper')
const Blog = require('../models/blog')
const User = require('../models/user')

const api = supertest(app)

let token = null

const login = async (username) => {
  const response = await api
    .post('/api/login')
    .send({ username: username, password: 'sekret' })

  return response.body.token
}

beforeEach(async () => {
  await Blog.deleteMany({})
  await User.deleteMany({})

  const passwordHash = await bcrypt.hash('sekret', 10)
  const user = new User({ username: 'root', name: 'Root', passwordHash })
  await user.save()

  const otherUser = new User({ username: 'other', name: 'Other', passwordHash })
  await otherUser.save()

  const blogs = helper.initialBlogs.map((blog) => ({ ...blog, user: user._id }))
  const savedBlogs = await Blog.insertMany(blogs)
  user.blogs = savedBlogs.map((blog) => blog._id)
  await user.save()

  token = await login('root')
})

describe('getting blogs', () => {
  test('blogs are returned as json', async () => {
    await api
      .get('/api/blogs')
      .expect(200)
      .expect('Content-Type', /application\/json/)
  })

  test('all blogs are returned', async () => {
    const response = await api.get('/api/blogs')
    assert.strictEqual(response.body.length, helper.initialBlogs.length)
  })

  test('the identifier of a blog is named id', async () => {
    const response = await api.get('/api/blogs')

    response.body.forEach((blog) => {
      assert(blog.id)
      assert.strictEqual(blog._id, undefined)
    })
  })

  test('the creator is shown with the blog', async () => {
    const response = await api.get('/api/blogs')
    assert.strictEqual(response.body[0].user.username, 'root')
  })
})

describe('adding a blog', () => {
  test('works with valid data', async () => {
    const newBlog = {
      title: 'Async is nice',
      author: 'Carl',
      url: 'http://example.com/async',
      likes: 3,
    }

    await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send(newBlog)
      .expect(201)
      .expect('Content-Type', /application\/json/)

    const blogsAtEnd = await helper.blogsInDb()
    assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length + 1)

    const titles = blogsAtEnd.map((blog) => blog.title)
    assert(titles.includes('Async is nice'))
  })

  test('likes is 0 if it is not given', async () => {
    const newBlog = {
      title: 'Nobody likes this',
      author: 'Carl',
      url: 'http://example.com/nolikes',
    }

    const response = await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send(newBlog)
      .expect(201)

    assert.strictEqual(response.body.likes, 0)
  })

  test('fails with 400 if title is missing', async () => {
    await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send({ author: 'Carl', url: 'http://example.com/notitle' })
      .expect(400)

    const blogsAtEnd = await helper.blogsInDb()
    assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length)
  })

  test('fails with 400 if url is missing', async () => {
    await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'No url', author: 'Carl' })
      .expect(400)

    const blogsAtEnd = await helper.blogsInDb()
    assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length)
  })

  test('fails with 401 if there is no token', async () => {
    await api
      .post('/api/blogs')
      .send({
        title: 'No token',
        author: 'Carl',
        url: 'http://example.com/notoken',
      })
      .expect(401)

    const blogsAtEnd = await helper.blogsInDb()
    assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length)
  })
})

describe('deleting a blog', () => {
  test('works for the creator', async () => {
    const blogsAtStart = await helper.blogsInDb()
    const blogToDelete = blogsAtStart[0]

    await api
      .delete(`/api/blogs/${blogToDelete.id}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(204)

    const blogsAtEnd = await helper.blogsInDb()
    assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length - 1)

    const ids = blogsAtEnd.map((blog) => blog.id)
    assert(!ids.includes(blogToDelete.id))
  })

  test('fails with 401 if there is no token', async () => {
    const blogsAtStart = await helper.blogsInDb()

    await api.delete(`/api/blogs/${blogsAtStart[0].id}`).expect(401)

    const blogsAtEnd = await helper.blogsInDb()
    assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length)
  })

  test('fails with 403 for another user', async () => {
    const blogsAtStart = await helper.blogsInDb()
    const otherToken = await login('other')

    await api
      .delete(`/api/blogs/${blogsAtStart[0].id}`)
      .set('Authorization', `Bearer ${otherToken}`)
      .expect(403)

    const blogsAtEnd = await helper.blogsInDb()
    assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length)
  })
})

describe('updating a blog', () => {
  test('likes can be changed', async () => {
    const blogsAtStart = await helper.blogsInDb()
    const blogToUpdate = blogsAtStart[0]

    const response = await api
      .put(`/api/blogs/${blogToUpdate.id}`)
      .send({ ...blogToUpdate, likes: 100 })
      .expect(200)

    assert.strictEqual(response.body.likes, 100)

    const blogsAtEnd = await helper.blogsInDb()
    const updatedBlog = blogsAtEnd.find((blog) => blog.id === blogToUpdate.id)
    assert.strictEqual(updatedBlog.likes, 100)
  })

  test('fails with 404 if the blog does not exist', async () => {
    const id = new mongoose.Types.ObjectId()

    await api
      .put(`/api/blogs/${id}`)
      .send({ title: 'x', url: 'y', likes: 1 })
      .expect(404)
  })
})

describe('commenting a blog', () => {
  test('adds the comment to the blog', async () => {
    const blogsAtStart = await helper.blogsInDb()

    await api
      .post(`/api/blogs/${blogsAtStart[0].id}/comments`)
      .send({ comment: 'nice blog' })
      .expect(201)

    const blogsAtEnd = await helper.blogsInDb()
    const blog = blogsAtEnd.find((b) => b.id === blogsAtStart[0].id)
    assert.deepStrictEqual(blog.comments, ['nice blog'])
  })

  test('fails with 400 if the comment is missing', async () => {
    const blogsAtStart = await helper.blogsInDb()

    await api
      .post(`/api/blogs/${blogsAtStart[0].id}/comments`)
      .send({})
      .expect(400)
  })
})

after(async () => {
  await mongoose.connection.close()
})
