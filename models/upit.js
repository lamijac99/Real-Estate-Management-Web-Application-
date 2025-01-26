'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  const Upit = sequelize.define('Upit', {
    tekst_upita: DataTypes.STRING,
  }, {
    tableName: 'upit' ,
    timestamps: false,   
  });

  Upit.associate = function(models) {
    // Relacija sa Korisnik i Nekretnina
    Upit.belongsTo(models.Korisnik, { foreignKey: 'korisnik_id' });
    Upit.belongsTo(models.Nekretnina, { foreignKey: 'nekretnina_id' });
  };

  return Upit;
};