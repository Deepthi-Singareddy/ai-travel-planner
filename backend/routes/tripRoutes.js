const generateTrip = require("../services/geminiService");
const express = require("express");
const Trip = require("../models/Trip");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/create", authMiddleware, async (req, res) => {
  try {
    const { destination, days, budget } = req.body;

    const trip = await Trip.create({
      user: req.user.id,
      destination,
      days,
      budget,
    });

    res.status(201).json({
      success: true,
      trip,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

router.get("/my-trips", authMiddleware, async (req, res) => {
  try {
    const trips = await Trip.find({
      user: req.user.id,
    });

    res.json({
      success: true,
      trips,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});
router.post("/generate-itinerary", authMiddleware, async (req, res) => {
  try {
    const { destination, days, budget } = req.body;

    const itinerary = `
Day 1: Arrive in ${destination} and explore local attractions.
Day 2: Visit popular tourist places in ${destination}.
Day 3: Enjoy local food and cultural activities.
Day ${days}: Return journey.
`;

    res.json({
      success: true,
      itinerary,
      tripDetails: {
        destination,
        days,
        budget,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});
router.post("/ai-generate", authMiddleware, async (req, res) => {
  try {
    const {
      destination,
      days,
      budgetType,
      interests,
    } = req.body;

    const aiData = await generateTrip(
      destination,
      days,
      budgetType,
      interests
    );

    const trip = await Trip.create({
      user: req.user.id,
      destination,
      days,
      budgetType,
      interests,
      itinerary: aiData.itinerary,
      estimatedBudget: aiData.estimatedBudget,
      hotels: aiData.hotels,
      packingList: aiData.packingList,
    });

    res.status(201).json({
      success: true,
      trip,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "AI Generation Failed",
    });
  }
});
module.exports = router;