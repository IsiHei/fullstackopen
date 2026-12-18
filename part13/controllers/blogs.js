const router = require('express').Router()
const { Op } = require('sequelize')
const { Blog, User } = require('../models')
const { userExtractor } = require('../util/middleware')

router.get('/', async (request, response) => {
  const where = {}

  if (request.query.search) {
    const search = `%${request.query.search}%`
    where[Op.or] = [
      { title: { [Op.iLike]: search } },
      { author: { [Op.iLike]: search } }
    ]
  }

  const blogs = await Blog.findAll({
    attributes: { exclude: ['userId'] },
    include: {
      model: User,
      attributes: ['id', 'username', 'name']
    },
    where,
    order: [['likes', 'DESC']]
  })

  response.json(blogs)
})

router.post('/', userExtractor, async (request, response) => {
  const { title, author, url, likes, year } = request.body
  const blog = await Blog.create({ title, author, url, likes, year, userId: request.user.id })
  response.status(201).json(blog)
})

router.delete('/:id', userExtractor, async (request, response) => {
  const blog = await Blog.findByPk(request.params.id)

  if (!blog) {
    return response.status(404).json({ error: 'blog not found' })
  }

  if (blog.userId !== request.user.id) {
    return response.status(403).json({ error: 'only the creator can delete a blog' })
  }

  await blog.destroy()
  response.status(204).end()
})

router.put('/:id', async (request, response) => {
  const blog = await Blog.findByPk(request.params.id)

  if (!blog) {
    return response.status(404).json({ error: 'blog not found' })
  }

  if (request.body.likes === undefined) {
    return response.status(400).json({ error: 'likes missing' })
  }

  blog.likes = request.body.likes
  await blog.save()
  response.json(blog)
})

module.exports = router
