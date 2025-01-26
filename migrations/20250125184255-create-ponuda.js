'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Ponuda', {
      id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
      },
      cijenaPonude: {
        type: Sequelize.FLOAT,
      },
      datumPonude: {
        type: Sequelize.DATEONLY, 
      },
      odbijenaPonuda: {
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
      },
      ponuda_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Ponuda',
          key: 'id',
        },
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Ponuda');
  }
};
