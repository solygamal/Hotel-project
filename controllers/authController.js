
const authServices = require('../services/authServices');

exports.login = function(req, res) {
  const { username, password } = req.body;
    console.log('🔐 Login request received:', username);

  try {
    const result = authServices.login(username, password);
    console.log('✅ Login result:', result);

    res.status(200).json({
      message: 'Login successful',
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
      user: result.user
    });
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
};

exports.logout = function(req, res) {
  const refreshToken = req.body.token;
  
  try {
    authServices.logout(refreshToken); 
    res.status(204).send(); 
  } catch (error) {
    res.status(400).json({ message: error.message || 'Logout failed' });
  }
};

exports.refreshToken = (req, res) => {
  const refreshToken = req.body.token;

  authServices.refreshToken(refreshToken)
    .then(accessToken => {
      res.status(200).json({ accessToken });
    })
    .catch(error => {
      res.status(error.code || 403).json({ message: error.message });
    });
};
