const { Sequelize } = require('sequelize')
const { Umzug, SequelizeStorage } = require('umzug')
const { DATABASE_URL } = require('./config')

// add ssl to dialectOptions here if your cloud database needs it
const sequelize = new Sequelize(DATABASE_URL)

const migrator = new Umzug({
  migrations: {
    glob: 'migrations/*.js'
  },
  storage: new SequelizeStorage({ sequelize, tableName: 'migrations' }),
  context: sequelize.getQueryInterface(),
  logger: console
})

const runMigrations = async () => {
  const migrations = await migrator.up()
  console.log('Migrations up to date', {
    files: migrations.map(migration => migration.name)
  })
}

const rollbackMigration = async () => {
  await sequelize.authenticate()
  await migrator.down()
}

const connectToDatabase = async () => {
  try {
    await sequelize.authenticate()
    await runMigrations()
    console.log('connected to the database')
  } catch (error) {
    console.log('failed to connect to the database', error)
    process.exit(1)
  }
}

module.exports = { connectToDatabase, rollbackMigration, sequelize }
