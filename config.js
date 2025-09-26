module.exports = {
  PORT: 3000,
  DB: {
    HOST: "127.0.0.1",
    PORT: 3306,
    USER: "root",
    PASSWORD: "your_password",
    NAME: "auth_demo",
    SSL: false
  },
  AUTH: {
    JWT_SECRET: "super_secret_change_me",
    EXPIRES_IN: "1h",
    BCRYPT_ROUNDS: 12
  }
};