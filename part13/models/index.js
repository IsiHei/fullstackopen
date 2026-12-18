const Blog = require('./blog')
const User = require('./user')
const ReadingList = require('./reading_list')
const Session = require('./session')

// the blogs that the user has added
User.hasMany(Blog)
Blog.belongsTo(User)

// the blogs on the reading list of the user
User.belongsToMany(Blog, { through: ReadingList, as: 'readings' })
Blog.belongsToMany(User, { through: ReadingList, as: 'readers' })

User.hasMany(Session)
Session.belongsTo(User)

module.exports = { Blog, User, ReadingList, Session }
