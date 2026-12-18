const dummy = () => {
  return 1
}

const totalLikes = (blogs) => {
  return blogs.reduce((sum, blog) => sum + blog.likes, 0)
}

const favoriteBlog = (blogs) => {
  if (blogs.length === 0) {
    return null
  }

  let favorite = blogs[0]
  blogs.forEach((blog) => {
    if (blog.likes > favorite.likes) {
      favorite = blog
    }
  })

  return favorite
}

const mostBlogs = (blogs) => {
  if (blogs.length === 0) {
    return null
  }

  // for example { 'Anna': 2, 'Bob': 1 }
  const counts = {}
  blogs.forEach((blog) => {
    counts[blog.author] = (counts[blog.author] || 0) + 1
  })

  let top = { author: '', blogs: 0 }
  Object.keys(counts).forEach((author) => {
    if (counts[author] > top.blogs) {
      top = { author: author, blogs: counts[author] }
    }
  })

  return top
}

const mostLikes = (blogs) => {
  if (blogs.length === 0) {
    return null
  }

  const likes = {}
  blogs.forEach((blog) => {
    likes[blog.author] = (likes[blog.author] || 0) + blog.likes
  })

  const authors = Object.keys(likes)
  let top = { author: authors[0], likes: likes[authors[0]] }
  authors.forEach((author) => {
    if (likes[author] > top.likes) {
      top = { author: author, likes: likes[author] }
    }
  })

  return top
}

module.exports = {
  dummy,
  totalLikes,
  favoriteBlog,
  mostBlogs,
  mostLikes,
}
