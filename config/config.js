const fs = require("fs");
module.exports = {
  development: {
    username: "admin",
    password: "SecureDevPass2026!",
    database: "admin",
    host: "localhost",
    dialect: "postgres",
  },

  production: {
    username: process.env.DB_USERNAME || 'doadmin',
    password: process.env.DB_PASSWORD || null, // Secrets hidden for GitHub push
    database: process.env.DB_NAME || 'defaultdb',
    host: process.env.DB_HOST || 'db-postgresql-sgp1-marketplace-do-user-15552454-0.c.db.ondigitalocean.com',
    dialect: 'postgres',
    port: process.env.DB_PORT || 25060,
    dialectOptions: {
        ssl: {
          ca: fs.readFileSync('config/ca-certificate.crt')
        },
    },
  },
};
