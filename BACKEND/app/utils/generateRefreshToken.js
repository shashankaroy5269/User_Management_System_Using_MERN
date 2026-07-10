const jwt = require("jsonwebtoken");

class GenerateRefreshToken {
  generate(user) {
    return jwt.sign(
      {
        id: user._id,
      },
      process.env.JWT_REFRESH_SECRET,
      {
        expiresIn: process.env.JWT_REFRESH_EXPIRE,
      }
    );
  }
}

module.exports = new GenerateRefreshToken();