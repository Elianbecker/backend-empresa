 'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('empleados', [
      {
        nombre: 'Alejandro',
        apellido: 'Villafañe',
        email: 'alejandro.villafañe@empresa.com',
        puesto: 'Gerente',
        salario: 120000.00,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        nombre: 'Kevin',
        apellido: 'Luna',
        email: 'kevin.luna@empresa.com',
        puesto: 'Desarrollador',
        salario: 95000.00,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        nombre: 'Pedro',
        apellido: 'Olarte',
        email: 'pedro.olarte@empresa.com',
        puesto: 'Analista',
        salario: 80000.00,
        created_at: new Date(),
        updated_at: new Date()
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('empleados', null, {});
  }
};
