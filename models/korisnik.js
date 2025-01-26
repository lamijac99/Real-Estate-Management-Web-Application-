module.exports = (sequelize, DataTypes) => {
  const Korisnik = sequelize.define('Korisnik', {
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER,
    },
    ime: {
      type: DataTypes.STRING,
    },
    prezime: {
      type: DataTypes.STRING,
    },
    username: {
      type: DataTypes.STRING,
    },
    password: {
      type: DataTypes.STRING,
    },
    admin: {
      type: DataTypes.BOOLEAN,
    }
  }, {
    tableName: 'korisnik', 
    timestamps: false,   
  });

  return Korisnik;
};
