const { test, after, beforeEach, describe } = require('node:test')
const assert = require('node:assert')
const mongoose = require('mongoose')
const supertest = require('supertest')
const bcrypt = require('bcryptjs')
const app = require('../app')
const helper = require('./test_helper')
const User = require('../models/user')

const api = supertest(app)

describe('when there is one user in the database', () => {
  beforeEach(async () => {
    await User.deleteMany({})

    const passwordHash = await bcrypt.hash('sekret', 10)
    const user = new User({ username: 'root', name: 'Root', passwordHash })
    await user.save()
  })

  // these users should not be created
  const checkInvalidUser = async (newUser, expectedError) => {
    const response = await api
      .post('/api/users')
      .send(newUser)
      .expect(400)
      .expect('Content-Type', /application\/json/)

    assert(response.body.error.includes(expectedError))

    const usersAtEnd = await helper.usersInDb()
    assert.strictEqual(usersAtEnd.length, 1)
  }

  test('a new user can be created', async () => {
    const newUser = {
      username: 'newuser',
      name: 'New User',
      password: 'salainen',
    }

    const response = await api.post('/api/users').send(newUser).expect(201)

    assert.strictEqual(response.body.passwordHash, undefined)

    const usersAtEnd = await helper.usersInDb()
    assert.strictEqual(usersAtEnd.length, 2)
    assert(usersAtEnd.map((user) => user.username).includes('newuser'))
  })

  test('fails if the username is already taken', async () => {
    await checkInvalidUser(
      { username: 'root', name: 'x', password: 'salainen' },
      'unique',
    )
  })

  test('fails if the username is missing', async () => {
    await checkInvalidUser({ name: 'x', password: 'salainen' }, 'username')
  })

  test('fails if the username is too short', async () => {
    await checkInvalidUser(
      { username: 'ab', name: 'x', password: 'salainen' },
      'username',
    )
  })

  test('fails if the password is missing', async () => {
    await checkInvalidUser({ username: 'newuser', name: 'x' }, 'password')
  })

  test('fails if the password is too short', async () => {
    await checkInvalidUser(
      { username: 'newuser', name: 'x', password: 'ab' },
      'password',
    )
  })
})

after(async () => {
  await mongoose.connection.close()
})
