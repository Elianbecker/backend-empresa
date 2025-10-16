  import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";
import { Usuario } from "./Usuario.js";

export const Registro = sequelize.define("Registro", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  fecha: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  hora: {
    type: DataTypes.TIME,
    allowNull: false
  },
  tipo: {
    type: DataTypes.ENUM("entrada", "salida"),
    allowNull: false
  }
}, {
  tableName: "registros",
  timestamps: true
});

Registro.belongsTo(Usuario, { foreignKey: "empleadoId", as: "empleado" });
Usuario.hasMany(Registro, { foreignKey: "empleadoId", as: "registros" });
