const jwt = require("jsonwebtoken");

class GenerateAccessToken {
  generate(user) {
    return jwt.sign(
      {
        id: user._id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_ACCESS_EXPIRE,
      }
    );
  }
}

module.exports = new GenerateAccessToken();