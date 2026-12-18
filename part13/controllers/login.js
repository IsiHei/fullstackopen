const router = require('express').Router()
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
const { SECRET } = require('../util/config')
const { User, Session } = require('../models')

router.post('/', async (request, response) => {
  const { username, password } = request.body

  if (!username || !password) {
    return response.status(400).json({ error: 'username or password missing' })
  }

  const user = await User.scope('withPassword').findOne({ where: { username } })

  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return response.status(401).json({ error: 'invalid username or password' })
  }

  if (user.disabled) {
    return response.status(401).json({ error: 'account disabled' })
  }

  const token = jwt.sign({ username: user.username, id: user.id }, SECRET)
  await Session.create({ token, userId: user.id })

  response.json({ token, username: user.username, name: user.name })
})

module.exports = router
