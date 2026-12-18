const jwt = require('jsonwebtoken')
const { SECRET } = require('./config')
const { User, Session } = require('../models')

// finds the logged in user and saves it to request.user
const userExtractor = async (request, response, next) => {
  const authorization = request.get('authorization')

  if (!authorization || !authorization.toLowerCase().startsWith('bearer ')) {
    return response.status(401).json({ error: 'token missing' })
  }

  const token = authorization.substring(7)

  // throws an error if the token is not valid
  jwt.verify(token, SECRET)

  // the session is removed from the database when the user logs out
  const session = await Session.findOne({
    where: { token },
    include: { model: User }
  })

  if (!session) {
    return response.status(401).json({ error: 'session has expired' })
  }

  if (session.user.disabled) {
    return response.status(401).json({ error: 'account disabled' })
  }

  request.user = session.user
  next()
}

const unknownEndpoint = (request, response) => {
  response.status(404).json({ error: 'unknown endpoint' })
}

const errorHandler = (error, request, response, next) => {
  console.error(error.message)

  if (error.name === 'SequelizeValidationError' || error.name === 'SequelizeUniqueConstraintError') {
    return response.status(400).json({ error: error.errors.map(e => e.message) })
  }
  if (error.name === 'SequelizeDatabaseError') {
    return response.status(400).json({ error: 'malformatted data' })
  }
  if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
    return response.status(401).json({ error: 'token invalid' })
  }

  next(error)
}

module.exports = { userExtractor, unknownEndpoint, errorHandler }
