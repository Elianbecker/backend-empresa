 'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Empleado extends Model {
    static associate(models) {
      
    }
  }
  Empleado.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    apellido: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    puesto: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    salario: {
      type: DataTypes.DECIMAL(10,2),
      allowNull: false,
    }
  }, {
    sequelize,
    modelName: 'Empleado',
    tableName: 'empleados',
    underscored: true,
  });

  return Empleado;
};
