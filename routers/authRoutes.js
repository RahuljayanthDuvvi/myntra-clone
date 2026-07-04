import express from "express";

const router = express.Router();

// LOGIN
router.post("/login", (req, res) => {
  const { email } = req.body;

  

  // store in session
  req.session.user = user;

  res.json({ message: "Login successful", user });
});

// PROFILE
router.get("/profile", (req, res) => {
  if (req.session.user) {
    res.json(req.session.user);
  } else {
    res.status(401).json({ message: "Not logged in" });
  }
});

// LOGOUT
router.post("/logout", (req, res) => {
  req.session.destroy();
  res.json({ message: "Logged out" });
});

export default router;