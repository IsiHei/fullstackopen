const router = require('express').Router()
const { sequelize } = require('../util/db')
const { Blog } = require('../models')

router.get('/', async (request, response) => {
  const authors = await Blog.findAll({
    attributes: [
      'author',
      [sequelize.fn('COUNT', sequelize.col('id')), 'blogs'],
      [sequelize.fn('SUM', sequelize.col('likes')), 'likes']
    ],
    group: 'author',
    order: [[sequelize.fn('SUM', sequelize.col('likes')), 'DESC']]
  })
  response.json(authors)
})

module.exports = router
