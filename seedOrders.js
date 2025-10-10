import mongoose from "mongoose";
import dotenv from "dotenv";
import Order from "./models/Order.js";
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

const seedOrders = async () => {
  try {
    await Order.deleteMany();

    // Get a user id
    const user = await User.findOne({ email: "john@example.com" });
    if (!user) {
      console.log("No user found");
      return;
    }

    const orders = [
      {
        user: user._id,
        customer: {
          name: "John Doe",
          email: "john@example.com",
          address: "123 Main St",
        },
        items: [
          {
            product: {
              title: "Product 1",
              price: 10.0,
            },
            quantity: 2,
          },
        ],
        total: 20.0,
        date: "2023-10-01",
        status: "processing",
      },
      {
        user: user._id,
        customer: {
          name: "John Doe",
          email: "john@example.com",
          address: "123 Main St",
        },
        items: [
          {
            product: {
              title: "Product 2",
              price: 15.0,
            },
            quantity: 1,
          },
        ],
        total: 15.0,
        date: "2023-10-02",
        status: "shipped",
      },
    ];

    await Order.insertMany(orders);
    console.log("Orders seeded successfully");
  } catch (err) {
    console.error(err.message);
  } finally {
    mongoose.connection.close();
  }
};

connectDB().then(() => seedOrders());
