import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
};

const seedUsers = async () => {
  try {
    await User.deleteMany(); // Clear existing users

    const users = [
      {
        username: "john",
        email: "john@example.com",
        password:
          "$2a$10$E1QeGdL6uO9rF1c0JHcFJ.jN5f4NwZpH7.PXbc6Ff7o1G2Wk1E7Zq", // hashed "123456"
      },
      {
        username: "alice",
        email: "alice@example.com",
        password:
          "$2a$10$H7PqUuM2z2Y5fAqVvJKF.Oi6bP1cA0nYQ1e7u1K2O3vQ4tZq8GJxK", // hashed "password123"
      },
      {
        username: "bob",
        email: "bob@example.com",
        password:
          "$2a$10$K1rFJ2vM5oZ3C6xTqL0h1uA2eB7kG9dN3p4Q5r6vW8yX1zC0L2m5a", // hashed "mypassword"
      },
    ];

    await User.insertMany(users);
    console.log("Users seeded successfully");
  } catch (err) {
    console.error(err.message);
  } finally {
    mongoose.connection.close();
  }
};

connectDB().then(() => seedUsers());
