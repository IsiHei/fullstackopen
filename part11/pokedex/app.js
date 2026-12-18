const path = require('path')
const express = require('express')
const app = express()

// get the port from env variable
const PORT = process.env.PORT || 5001

app.use(express.static('dist'))

// used to check that the app is running
app.get('/health', (req, res) => {
  res.send('ok')
})

// react router takes care of the other addresses
app.get('/*splat', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist/index.html'))
})

const start = async () => {
  await app.listen(PORT)
  console.log(`server started on port ${PORT}`)
}

start()
