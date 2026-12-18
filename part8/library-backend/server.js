const http = require('http')
const express = require('express')
const cors = require('cors')
const jwt = require('jsonwebtoken')
const { ApolloServer } = require('@apollo/server')
const { expressMiddleware } = require('@as-integrations/express5')
const { makeExecutableSchema } = require('@graphql-tools/schema')
const { WebSocketServer } = require('ws')
const { useServer } = require('graphql-ws/use/ws')

const typeDefs = require('./schema')
const resolvers = require('./resolvers')
const User = require('./models/user')

// finds the user that the token belongs to
const getUser = async (authorization) => {
  if (!authorization || !authorization.startsWith('Bearer ')) {
    return null
  }

  try {
    const token = authorization.replace('Bearer ', '')
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET)
    return await User.findById(decodedToken.id)
  } catch {
    return null
  }
}

const startServer = async (port) => {
  const app = express()
  const httpServer = http.createServer(app)
  const schema = makeExecutableSchema({ typeDefs, resolvers })

  // subscriptions use websockets
  const wsServer = new WebSocketServer({ server: httpServer, path: '/' })
  useServer({ schema }, wsServer)

  const server = new ApolloServer({ schema })
  await server.start()

  app.use(
    '/',
    cors(),
    express.json(),
    expressMiddleware(server, {
      context: async ({ req }) => {
        const currentUser = await getUser(req.headers.authorization)
        return { currentUser }
      },
    }),
  )

  httpServer.listen(port, () => {
    console.log(`Server is now running on http://localhost:${port}`)
  })
}

module.exports = startServer
