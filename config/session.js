import session from "express-session";

const sessionMiddleware = session({
  secret: "rahul_super_secret_key_2026",
  resave: false,
  saveUninitialized: false,

  cookie: {
    httpOnly: true,
    secure: false, // true if HTTPS
  },
});

export default sessionMiddleware;