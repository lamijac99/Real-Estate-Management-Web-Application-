'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  const Zahtjev = sequelize.define('Zahtjev', {
    trazeniDatum: DataTypes.DATEONLY,
    odobren: DataTypes.BOOLEAN,
    tekst_upita: DataTypes.STRING,
  }, {
    tableName: 'zahtjev',
    timestamps: false,   
  });

  Zahtjev.associate = function(models) {
    Zahtjev.belongsTo(models.Korisnik, { foreignKey: 'korisnik_id' });
    Zahtjev.belongsTo(models.Nekretnina, { foreignKey: 'nekretnina_id' });
  };

  return Zahtjev;
};
