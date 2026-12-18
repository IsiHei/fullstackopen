const Blog = require('../models/blog')
const User = require('../models/user')

const initialBlogs = [
  {
    title: 'My first React app',
    author: 'Anna',
    url: 'http://example.com/1',
    likes: 7,
  },
  {
    title: 'Learning Node',
    author: 'Bob',
    url: 'http://example.com/2',
    likes: 5,
  },
]

const blogsInDb = async () => {
  const blogs = await Blog.find({})
  return blogs.map((blog) => blog.toJSON())
}

const usersInDb = async () => {
  const users = await User.find({})
  return users.map((user) => user.toJSON())
}

module.exports = { initialBlogs, blogsInDb, usersInDb }
