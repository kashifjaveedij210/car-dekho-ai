
export const seedDatabase = async () => {
  try {
    // Clear existing data
    await Car.deleteMany();

    // Create sample cars
    const sampleCars = [
      {
        name: "Toyota Camry",
        model: "2022",
        year: 2022,
        price: 25000,
        fuelType: "Petrol",
        mileage: 15000,
        safetyRating: 5,
        features: ["Bluetooth", "Backup Camera"]
      },
      {
        name: "Honda Civic",
        model: "2022",
        year: 2022,
        price: 22000,
        fuelType: "Hybrid",
        mileage: 18000,
        safetyRating: 4,
        features: ["Bluetooth", "Backup Camera"]
      }
    ];

    await Car.insertMany(sampleCars);
    console.log("Database seeded successfully");
  } catch (error) {
    console.error("Error seeding database:", error);
  }
};