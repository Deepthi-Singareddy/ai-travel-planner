const mongoose = require("mongoose");

const ActivitySchema = new mongoose.Schema({
  title: String,
  description: String,
  estimatedCost: Number,
});

const DaySchema = new mongoose.Schema({
  dayNumber: Number,
  activities: [ActivitySchema],
});

const HotelSchema = new mongoose.Schema({
  name: String,
  type: String,
  pricePerNight: Number,
  rating: String,
});

const PackingItemSchema = new mongoose.Schema({
  item: String,
  packed: {
    type: Boolean,
    default: false,
  },
});

const TripSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    destination: {
      type: String,
      required: true,
    },

    days: {
      type: Number,
      required: true,
    },

    budgetType: {
      type: String,
      enum: ["Low", "Medium", "High"],
      required: true,
    },

    interests: [String],

    itinerary: [DaySchema],

    estimatedBudget: {
      flights: Number,
      accommodation: Number,
      food: Number,
      activities: Number,
      total: Number,
    },

    hotels: [HotelSchema],

    packingList: [PackingItemSchema],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Trip", TripSchema);