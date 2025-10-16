 const { Sequelize } = require('sequelize');
const path = require('path');
const fs = require('fs');

const isTest = process.env.NODE_ENV === 'test';

const sequelize = new Sequelize({
  dialect: process.env.DB_DIALECT || 'mysql',
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  username: process.env.DB_USERNAME || 'admin',
  password: process.env.DB_PASSWORD || 'root',
  database: process.env.DB_NAME || 'ICARO_0225',
  logging: false,
});


const Empleado = require('./empleado')(sequelize, Sequelize.DataTypes);


const db = { sequelize, Sequelize, Empleado };

module.exports = db;
