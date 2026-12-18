const { Model, DataTypes } = require('sequelize')
const { sequelize } = require('../util/db')

class Blog extends Model {}

Blog.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  author: {
    type: DataTypes.TEXT
  },
  url: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  title: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  likes: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    validate: {
      isInt: { msg: 'likes must be a number' }
    }
  },
  year: {
    type: DataTypes.INTEGER,
    validate: {
      isInt: { msg: 'year must be a number' },
      min: {
        args: [1991],
        msg: 'year must be at least 1991'
      },
      notInFuture(value) {
        if (value > new Date().getFullYear()) {
          throw new Error('year can not be in the future')
        }
      }
    }
  }
}, {
  sequelize,
  underscored: true,
  timestamps: true,
  modelName: 'blog'
})

module.exports = Blog
