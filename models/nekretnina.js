'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  const Nekretnina = sequelize.define('Nekretnina', {
    tip_nekretnine: DataTypes.STRING,
    naziv: DataTypes.STRING,
    kvadratura: DataTypes.INTEGER,
    cijena: DataTypes.FLOAT,
    tip_grijanja: DataTypes.STRING,
    lokacija: DataTypes.STRING,
    godina_izgradnje: DataTypes.INTEGER,
    datum_objave: DataTypes.DATEONLY,
    opis: DataTypes.STRING,
  }, {
    tableName: 'nekretnina' ,
    timestamps: false,   
  });

  
  Nekretnina.associate = function(models) {
    Nekretnina.hasMany(models.Upit, { foreignKey: 'nekretnina_id', as: 'upiti' });
    Nekretnina.hasMany(models.Zahtjev, { foreignKey: 'nekretnina_id', as: 'zahtjevi' });
    Nekretnina.hasMany(models.Ponuda, { foreignKey: 'nekretnina_id', as: 'ponude' });
  };

  Nekretnina.prototype.getInteresovanja = async function () {
    const upiti = await this.getUpiti();
    const zahtjevi = await this.getZahtjevi();
    const ponude = await this.getPonude();

    return [
      ...upiti.map(upit => ({ ...upit.dataValues, tip: 'Upit' })),
      ...zahtjevi.map(zahtjev => ({ ...zahtjev.dataValues, tip: 'Zahtjev' })),
      ...ponude.map(ponuda => ({ ...ponuda.dataValues, tip: 'Ponuda' })),
    ];
  };

  return Nekretnina;
};
