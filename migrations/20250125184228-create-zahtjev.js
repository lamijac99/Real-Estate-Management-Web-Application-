'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Zahtjev', {
      id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
      },
      trazeniDatum: {
        type: Sequelize.DATEONLY,  
      },
      odobren: {
        type: Sequelize.BOOLEAN,
      },
      tekst_upita: {
        type: Sequelize.STRING,
      },
      korisnik_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Korisnik',
          key: 'id',
        },
        allowNull: false,
      },
      nekretnina_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Nekretnina',
          key: 'id',
        },
        allowNull: false,
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Zahtjev');
  }
};
