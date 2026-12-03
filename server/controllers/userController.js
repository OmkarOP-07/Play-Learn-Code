import User from "../models/User.js";

const MAX_POINTS = 170;

// Get user by ID (returns safe fields including points and completedGames)
export const getUserById = async (req, res) => {
  const { id } = req.params;

  try {
    const user = await User.findById(id).select("-password -otp -otpExpires");
    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      username: user.username,
      points: user.points || 0,
      completedGames: Array.isArray(user.completedGames) ? user.completedGames : [],
      photoURL: user.photoURL || "",
    });
  } catch (err) {
    console.error("Error getting user:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const updateUserPoints = async (req, res) => {
  try {
    const { userId, points, gameId, completedGames } = req.body || {};

    if (!userId) {
      return res.status(400).json({ message: "userId is required" });
    }

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (!Array.isArray(user.completedGames)) {
      user.completedGames = [];
    }

    // Prevent awarding points twice for the same game
    if (gameId && user.completedGames.includes(gameId)) {
      return res.status(200).json({
        message: "Points already awarded for this game",
        points: user.points || 0,
        completedGames: user.completedGames,
        alreadyCompleted: true,
      });
    }

    if (typeof points === "number" && !Number.isNaN(points)) {
      const clampedPoints = Math.max(user.points || 0, Math.min(MAX_POINTS, points));
      user.points = clampedPoints;
    }

    if (gameId && !user.completedGames.includes(gameId)) {
      user.completedGames.push(gameId);
    }

    if (Array.isArray(completedGames)) {
      for (const id of completedGames) {
        if (typeof id === "string" && id && !user.completedGames.includes(id)) {
          user.completedGames.push(id);
        }
      }
    }

    await user.save();

    res.status(200).json({
      message: "Points updated successfully",
      points: user.points,
      completedGames: user.completedGames,
      alreadyCompleted: false,
    });
  } catch (error) {
    console.error("Error updating points:", error);
    res.status(500).json({ message: "Server error" });
  }
};
