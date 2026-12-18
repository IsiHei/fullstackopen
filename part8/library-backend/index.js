require('dotenv').config()
const connectToDatabase = require('./db')
const startServer = require('./server')

const PORT = process.env.PORT || 4000

const main = async () => {
  await connectToDatabase(process.env.MONGODB_URI)
  await startServer(PORT)
}

main()
