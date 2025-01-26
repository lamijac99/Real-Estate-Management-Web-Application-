'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  const Ponuda = sequelize.define('Ponuda', {
    cijenaPonude: DataTypes.FLOAT,
    datumPonude: DataTypes.DATEONLY,
    odbijenaPonuda: DataTypes.BOOLEAN,
    tekst_upita: DataTypes.STRING,
  }, {
    tableName: 'ponuda' ,
    timestamps: false,   
  });

  Ponuda.associate = function(models) {
    Ponuda.belongsTo(models.Korisnik, { foreignKey: 'korisnik_id' });
    Ponuda.belongsTo(models.Nekretnina, { foreignKey: 'nekretnina_id' });
    Ponuda.hasMany(models.Ponuda, { foreignKey: 'ponuda_id' }); 
  };

  return Ponuda;
};
