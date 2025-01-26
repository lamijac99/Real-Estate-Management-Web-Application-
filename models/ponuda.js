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
    ponuda_id: {  // Dodajte ovo za vezivanje ponuda
      type: DataTypes.INTEGER,
      allowNull: true
    }
  }, {
    tableName: 'ponuda',
    timestamps: false,
  });

  Ponuda.associate = function(models) {
    Ponuda.belongsTo(models.Korisnik, { foreignKey: 'korisnik_id' });
    Ponuda.belongsTo(models.Nekretnina, { foreignKey: 'nekretnina_id' });
    Ponuda.hasMany(models.Ponuda, { foreignKey: 'ponuda_id' }); 
  };

  
  Ponuda.prototype.getVezanePonude = async function() {
    return await Ponuda.findAll({
      where: {
        ponuda_id: this.id
      }
    });
  };

  return Ponuda;
};
