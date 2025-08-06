
const users = [
  { id: 1, username: 'sally', password: '1234' },
  { id: 2, username: 'admin', password: 'admin' }
];

const findUser = (username) => users.find(u => u.username === username);
const findUserById = (id) => users.find(u => u.id === id);

module.exports = {
  users,
  findUser,
  findUserById
};

