'use strict';
const bcrypt = require('bcrypt');

/** @type {import('sequelize-cli').Seeder} */
module.exports = {
  async up (queryInterface) {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash('password123', salt);

    await queryInterface.bulkInsert('users', [
      {
        id: require('uuid').v4(),
        name: 'Admin User',
        email: 'admin@example.com',
        password_hash: hash,
        role: 'admin',
        created_at: new Date(),
        updated_at: new Date()
      }
    ], {});
  },

  async down (queryInterface) {
    await queryInterface.bulkDelete('users', { email: 'admin@example.com' }, {});
  }
};
