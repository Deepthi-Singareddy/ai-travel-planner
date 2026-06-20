const generateTrip = async (
  destination,
  days,
  budgetType,
  interests
) => {
  return {
    itinerary: [
      {
        dayNumber: 1,
        activities: [
          {
            title: `Explore ${destination}`,
            description: "City sightseeing and local attractions",
            estimatedCost: 100,
          },
        ],
      },
      {
        dayNumber: 2,
        activities: [
          {
            title: "Food Tour",
            description: "Try local food and culture",
            estimatedCost: 80,
          },
        ],
      },
    ],

    estimatedBudget: {
      flights: 400,
      accommodation: 300,
      food: 150,
      activities: 100,
      total: 950,
    },

    hotels: [
      {
        name: `${destination} Budget Hotel`,
        type: "Budget",
        pricePerNight: 50,
        rating: "4.2",
      },
      {
        name: `${destination} Grand Hotel`,
        type: "Mid",
        pricePerNight: 120,
        rating: "4.5",
      },
    ],

    packingList: [
      { item: "Passport" },
      { item: "Phone Charger" },
      { item: "Clothes" },
    ],
  };
};

module.exports = generateTrip;