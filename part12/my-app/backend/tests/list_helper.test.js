const { test, describe } = require('node:test')
const assert = require('node:assert')
const listHelper = require('../utils/list_helper')

const blogs = [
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
  {
    title: 'CSS is hard',
    author: 'Anna',
    url: 'http://example.com/3',
    likes: 2,
  },
  {
    title: 'Testing with Node',
    author: 'Carl',
    url: 'http://example.com/4',
    likes: 12,
  },
  {
    title: 'What is MongoDB',
    author: 'Anna',
    url: 'http://example.com/5',
    likes: 0,
  },
]

const listWithOneBlog = [blogs[1]]

test('dummy returns one', () => {
  const result = listHelper.dummy([])
  assert.strictEqual(result, 1)
})

describe('total likes', () => {
  test('of empty list is zero', () => {
    assert.strictEqual(listHelper.totalLikes([]), 0)
  })

  test('when list has only one blog, equals the likes of that', () => {
    assert.strictEqual(listHelper.totalLikes(listWithOneBlog), 5)
  })

  test('of a bigger list is calculated right', () => {
    assert.strictEqual(listHelper.totalLikes(blogs), 26)
  })
})

describe('favorite blog', () => {
  test('of empty list is null', () => {
    assert.strictEqual(listHelper.favoriteBlog([]), null)
  })

  test('when list has only one blog, is that blog', () => {
    assert.deepStrictEqual(listHelper.favoriteBlog(listWithOneBlog), blogs[1])
  })

  test('of a bigger list is the one with most likes', () => {
    assert.deepStrictEqual(listHelper.favoriteBlog(blogs), blogs[3])
  })
})

describe('most blogs', () => {
  test('of empty list is null', () => {
    assert.strictEqual(listHelper.mostBlogs([]), null)
  })

  test('when list has only one blog, is the author of that', () => {
    assert.deepStrictEqual(listHelper.mostBlogs(listWithOneBlog), {
      author: 'Bob',
      blogs: 1,
    })
  })

  test('of a bigger list is the author with most blogs', () => {
    assert.deepStrictEqual(listHelper.mostBlogs(blogs), {
      author: 'Anna',
      blogs: 3,
    })
  })
})

describe('most likes', () => {
  test('of empty list is null', () => {
    assert.strictEqual(listHelper.mostLikes([]), null)
  })

  test('when list has only one blog, is the author of that', () => {
    assert.deepStrictEqual(listHelper.mostLikes(listWithOneBlog), {
      author: 'Bob',
      likes: 5,
    })
  })

  test('of a bigger list is the author with most likes', () => {
    assert.deepStrictEqual(listHelper.mostLikes(blogs), {
      author: 'Carl',
      likes: 12,
    })
  })
})
