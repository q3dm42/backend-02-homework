const fs = require('fs');
const path = require('path');

const usersFilePath = path.join(__dirname, '..', 'data', 'users.json');

function readUsers(callback) {
    fs.readFile(usersFilePath, 'utf8', callback);
}

module.exports = { readUsers };
