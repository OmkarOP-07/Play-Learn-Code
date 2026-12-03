import express from "express";
import { getUserById, updateUserPoints } from "../controllers/userController.js";

const router = express.Router();

// Add a test route to verify the router is working
router.get("/test", (req, res) => {
  res.json({ message: "User routes are working" });
});

// Get latest user points and completed games
router.get('/:id', getUserById);

// Route for updating points (kept backwards-compatible with existing frontend calls)
router.post('/updatePoints', updateUserPoints);


export default router;