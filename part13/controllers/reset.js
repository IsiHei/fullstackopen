const router = require('express').Router()
const { Blog, ReadingList, Session, User } = require('../models')

// empties the database for the tests
router.post('/', async (request, response) => {
  await ReadingList.destroy({ where: {} })
  await Session.destroy({ where: {} })
  await Blog.destroy({ where: {} })
  await User.destroy({ where: {} })

  response.status(204).end()
})

module.exports = router
