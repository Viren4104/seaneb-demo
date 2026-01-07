const Sequelize = require('sequelize');
const dbConfig = require('../config/database.config.js');

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  logging: false, // Set to true if you want to see SQL queries
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  }
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Import Models
db.users = require('./user.model.js')(sequelize, Sequelize);
db.otps = require('./otp.model.js')(sequelize, Sequelize);

module.exports = db;