const { faker } = require('@faker-js/faker');

module.exports = {
  testRole: {
    title: 'admin'
  },

  testRole2: {
    title: 'regular'
  },

  testUser: {
    userName: faker.internet.username(),
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),
    password: faker.internet.password()
  },

  testUser2: {
    userName: faker.internet.username(),
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),
    password: faker.internet.password()
  },

  testUser3: {
    userName: faker.internet.username(),
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),
    password: faker.internet.password()
  },

  testUser4: {
    userName: faker.internet.username(),
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),
    password: faker.internet.password()
  },

  testDocument: {
    title: faker.lorem.sentence({ min: 7, max: 7 }),
    content: faker.lorem.paragraphs(),
  },

  testDocument2: {
    title: faker.finance.accountName(),
    content: faker.lorem.paragraph(),
    access: 'private',
  },

  testDocument3: {
    title: faker.commerce.department(),
    content: faker.lorem.paragraph(),
  },

  documentsCollection() {
    const documentsParams = [];

    for (let i = 0; i <= 15; i += 1) {
      documentsParams.push({
        title: faker.lorem.sentence({ min: 7, max: 7 }),
        content: faker.lorem.paragraph(),
        userId: 1
      });
    }

    return documentsParams;
  }
};
