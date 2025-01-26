'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('korisnik', [
      {
        username: 'admin',
        password: '$2a$10$ecyR4Se0Fb.J4cMLGqg7euKzh2LiZ8FesA1SAyM5axWpVnfTx4ZHe',  //admin
        admin: true,
       
      },
      {
        username: 'user',
        password: '$2a$10$2ssyipHHc0hMXddrrRfpDeTDJ33j.3HRqjB0Og5IV9FgtRvWubk7K',  //user
        admin: false,
        
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('korisnik', null, {});
  },
};
