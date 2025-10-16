 const createError = require('http-errors');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');

const empleadosRouter = require('./routes/empleados');
const authRouter = require('./routes/auth');       

const { sequelize } = require('./models');

const app = express();


app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));


app.use('/empleados', empleadosRouter);
app.use('/auth', authRouter);


(async () => {
  try {
    await sequelize.sync();
    console.log('Database sincronizada');
  } catch (e) {
    console.error('Database error de sincronizacion:', e);
  }
})();


app.use((req, res, next) => {
  res.status(404).json({ mensaje: 'Ruta no encontrada' });
});


app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ error: err.message });
});


const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));

module.exports = app;
