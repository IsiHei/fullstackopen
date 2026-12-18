const { Sequelize, QueryTypes } = require('sequelize')
const { DATABASE_URL } = require('./util/config')

const sequelize = new Sequelize(DATABASE_URL)

const main = async () => {
  try {
    const blogs = await sequelize.query('SELECT * FROM blogs', { type: QueryTypes.SELECT })
    blogs.forEach(blog => {
      console.log(`${blog.author}: '${blog.title}', ${blog.likes} likes`)
    })
    await sequelize.close()
  } catch (error) {
    console.log('could not read the blogs:', error.message)
  }
}

main()
