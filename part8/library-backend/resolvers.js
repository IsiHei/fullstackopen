const { GraphQLError } = require('graphql')
const { PubSub } = require('graphql-subscriptions')
const jwt = require('jsonwebtoken')
const Author = require('./models/author')
const Book = require('./models/book')
const User = require('./models/user')

const pubsub = new PubSub()

const checkLogin = (context) => {
  if (!context.currentUser) {
    throw new GraphQLError('not authenticated', {
      extensions: { code: 'UNAUTHENTICATED' },
    })
  }
}

const badInput = (message) => {
  return new GraphQLError(message, {
    extensions: { code: 'BAD_USER_INPUT' },
  })
}

const resolvers = {
  Query: {
    bookCount: async () => Book.countDocuments(),
    authorCount: async () => Author.countDocuments(),
    allBooks: async (root, args) => {
      const filter = {}

      if (args.author) {
        const author = await Author.findOne({ name: args.author })
        if (!author) {
          return []
        }
        filter.author = author._id
      }

      if (args.genre) {
        // finds the books that have this genre in their genres array
        filter.genres = args.genre
      }

      return Book.find(filter).populate('author')
    },
    allAuthors: async () => {
      // only two database queries, no matter how many authors there are
      const authors = await Author.find({})
      const books = await Book.find({})

      return authors.map((author) => ({
        id: author._id.toString(),
        name: author.name,
        born: author.born,
        bookCount: books.filter((book) => author._id.equals(book.author)).length,
      }))
    },
    me: (root, args, context) => context.currentUser,
  },
  Author: {
    bookCount: async (root) => {
      // allAuthors has already counted the books
      if (root.bookCount !== undefined) {
        return root.bookCount
      }
      return Book.countDocuments({ author: root._id })
    },
  },
  Mutation: {
    addBook: async (root, args, context) => {
      checkLogin(context)

      try {
        let author = await Author.findOne({ name: args.author })
        if (!author) {
          author = new Author({ name: args.author })
          await author.save()
        }

        const book = new Book({ ...args, author: author._id })
        await book.save()
        await book.populate('author')

        pubsub.publish('BOOK_ADDED', { bookAdded: book })

        return book
      } catch (error) {
        throw badInput(`Saving book failed: ${error.message}`)
      }
    },
    editAuthor: async (root, args, context) => {
      checkLogin(context)

      const author = await Author.findOne({ name: args.name })
      if (!author) {
        return null
      }

      author.born = args.setBornTo

      try {
        await author.save()
      } catch (error) {
        throw badInput(`Saving author failed: ${error.message}`)
      }

      return author
    },
    createUser: async (root, args) => {
      const user = new User({
        username: args.username,
        favoriteGenre: args.favoriteGenre,
      })

      try {
        await user.save()
      } catch (error) {
        throw badInput(`Creating user failed: ${error.message}`)
      }

      return user
    },
    login: async (root, args) => {
      const user = await User.findOne({ username: args.username })

      // all users have the same password in this exercise
      if (!user || args.password !== 'secret') {
        throw badInput('wrong credentials')
      }

      const userForToken = {
        username: user.username,
        id: user._id,
      }

      return { value: jwt.sign(userForToken, process.env.JWT_SECRET) }
    },
    _resetDatabase: async () => {
      if (process.env.NODE_ENV !== 'test') {
        throw new GraphQLError('_resetDatabase is only available in test mode')
      }
      await Author.deleteMany({})
      await Book.deleteMany({})
      await User.deleteMany({})
      return true
    },
  },
  Subscription: {
    bookAdded: {
      subscribe: () => pubsub.asyncIterableIterator('BOOK_ADDED'),
    },
  },
}

module.exports = resolvers
