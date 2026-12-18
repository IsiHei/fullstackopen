const router = require('express').Router()
const bcrypt = require('bcryptjs')
const { Blog, User } = require('../models')

router.get('/', async (request, response) => {
  const users = await User.findAll({
    include: {
      model: Blog,
      attributes: { exclude: ['userId'] }
    }
  })
  response.json(users)
})

router.post('/', async (request, response) => {
  const { username, name, password } = request.body

  if (!password) {
    return response.status(400).json({ error: 'password missing' })
  }

  const passwordHash = await bcrypt.hash(password, 10)
  const user = await User.create({ username, name, passwordHash })

  response.status(201).json({
    id: user.id,
    username: user.username,
    name: user.name,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt
  })
})

router.get('/:id', async (request, response) => {
  // ?read=true or ?read=false shows only a part of the reading list
  const where = {}
  if (request.query.read === 'true' || request.query.read === 'false') {
    where.read = request.query.read === 'true'
  }

  const user = await User.findByPk(request.params.id, {
    attributes: ['name', 'username'],
    include: {
      model: Blog,
      as: 'readings',
      attributes: ['id', 'url', 'title', 'author', 'likes', 'year'],
      through: {
        attributes: ['read', 'id'],
        where
      }
    }
  })

  if (!user) {
    return response.status(404).json({ error: 'user not found' })
  }

  response.json(user)
})

router.put('/:username', async (request, response) => {
  const user = await User.findOne({ where: { username: request.params.username } })

  if (!user) {
    return response.status(404).json({ error: 'user not found' })
  }

  user.name = request.body.name
  await user.save()
  response.json(user)
})

module.exports = router
