'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Nekretnina', {
      id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
      },
      tip_nekretnine: {
        type: Sequelize.STRING,
      },
      naziv: {
        type: Sequelize.STRING,
      },
      kvadratura: {
        type: Sequelize.INTEGER,
      },
      cijena: {
        type: Sequelize.FLOAT,
      },
      tip_grijanja: {
        type: Sequelize.STRING,
      },
      lokacija: {
        type: Sequelize.STRING,
      },
      godina_izgradnje: {
        type: Sequelize.INTEGER,
      },
      datum_objave: {
        type: Sequelize.DATEONLY,  
      },
      opis: {
        type: Sequelize.STRING,
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Nekretnina');
  }
};
