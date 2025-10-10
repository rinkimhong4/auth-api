import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },
    customer: {
      name: { type: String, required: true },
      email: { type: String, required: true },
      address: { type: String, required: true },
    },
    items: [
      {
        product: {
          title: { type: String, required: true },
          price: { type: Number, required: true },
        },
        quantity: { type: Number, required: true },
      },
    ],
    total: { type: Number, required: true },
    date: { type: String, required: true },
    status: { type: String, default: "processing" },
  },
  { timestamps: true }
);

export default mongoose.model("orders", OrderSchema);
