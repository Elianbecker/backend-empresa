 const { Sequelize } = require('sequelize');
const config = require('./config/config.js');

const sequelize = new Sequelize(config.development);

async function testConnection() {
  try {
    await sequelize.authenticate();
    console.log('Conexión exitosa con la base de datos ICARO_0225');
  } catch (error) {
    console.error('Error al conectar con la base de datos:', error.message);
  } finally {
    await sequelize.close();
  }
}

testConnection();
