const router = require('express').Router()
const { Blog, ReadingList, User } = require('../models')
const { userExtractor } = require('../util/middleware')

router.post('/', async (request, response) => {
  const { blogId, userId } = request.body

  if (!blogId || !userId) {
    return response.status(400).json({ error: 'blogId or userId missing' })
  }

  if (!await Blog.findByPk(blogId)) {
    return response.status(404).json({ error: 'blog not found' })
  }
  if (!await User.findByPk(userId)) {
    return response.status(404).json({ error: 'user not found' })
  }

  if (await ReadingList.findOne({ where: { blogId, userId } })) {
    return response.status(400).json({ error: 'blog is already on the reading list' })
  }

  const reading = await ReadingList.create({ blogId, userId })
  response.status(201).json(reading)
})

router.put('/:id', userExtractor, async (request, response) => {
  const reading = await ReadingList.findByPk(request.params.id)

  if (!reading) {
    return response.status(404).json({ error: 'reading list entry not found' })
  }

  if (reading.userId !== request.user.id) {
    return response.status(401).json({ error: 'this is not on your reading list' })
  }

  if (typeof request.body.read !== 'boolean') {
    return response.status(400).json({ error: 'read must be true or false' })
  }

  reading.read = request.body.read
  await reading.save()
  response.json(reading)
})

module.exports = router
