const jwt = require('jsonwebtoken');
const { users, findUser, findUserById } = require('../models/fakeData');
console.log('users:', users);


const refreshTokens = require('../models/token');

const { 
  ACCESS_TOKEN_SECRET, 
  REFRESH_TOKEN_SECRET,
  ACCESS_TOKEN_EXPIRES_IN,
  REFRESH_TOKEN_EXPIRES_IN
} = require('../config/config');

// Acess Token
const generateAccessToken = (user) => {
  return jwt.sign(
    { userId: user.id, username: user.username },
    ACCESS_TOKEN_SECRET,
    { expiresIn: ACCESS_TOKEN_EXPIRES_IN }
  );
};

// توليد Refresh Token
const generateRefreshToken = (user) => {
  return jwt.sign(
    { userId: user.id },
    REFRESH_TOKEN_SECRET,
    { expiresIn: REFRESH_TOKEN_EXPIRES_IN }
  );
};

// Login
const login = (username, password) => {
  const user = users.find(u => u.username === username && u.password === password);
  
  if (!user) {
    throw new Error('Invalid credentials');
  }

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  
  // تخزين Refresh Token
  refreshTokens.push(refreshToken);

  return { 
    accessToken, 
    refreshToken,
    user: {
      id: user.id,
      username: user.username
    }
  };
};




const refreshToken = (token) => {
  return new Promise((resolve, reject) => {
    if (!token) {
      return reject({ code: 401, message: 'No token provided' });
    }
    if (!refreshTokens.includes(token)) {
      return reject({ code: 403, message: 'Invalid refresh token' });
    }

    jwt.verify(token, REFRESH_TOKEN_SECRET, (err, user) => {
      if (err) {
        return reject({ code: 403, message: 'Invalid or expired token' });
      }

      const foundUser = findUserById(user.userId);
      if (!foundUser) {
        return reject({ code: 404, message: 'User not found' });
      }

      const accessToken = generateAccessToken({
        id: foundUser.id,
        username: foundUser.username,
      });

      resolve(accessToken);
    });
  });
};



// Logout
const logout = (refreshToken) => {
  const index = refreshTokens.indexOf(refreshToken);
  if (index > -1) {
    refreshTokens.splice(index, 1);
  }
  else {
  throw new Error("Refresh token not found");
}

};


// التحقق من صحة Token
const verifyToken = (token) => {
  return jwt.verify(token, ACCESS_TOKEN_SECRET);
};


module.exports = {
  login,
  refreshToken,
  logout,
  verifyToken
};