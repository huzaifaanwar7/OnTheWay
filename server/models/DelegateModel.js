// models/DelegateModel.js
import mongoose from "mongoose";

const DelegateSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },       // "+968 9xxxxxxx"
    fee: { type: Number, required: true },         // delivery fee in OMR
    rating: { type: Number, default: 4.5 },
    // نستخدم avatar لأنه هو اللي استخدمناه في insertMany
    avatar: { type: String },
    // المكان هنا نص: "muscat" / "seeb" / "barka" ...
    place: { type: String, required: true },
  },
  { timestamps: true }
);

// Model: Delegate  |  Collection: delegates
const DelegateModel = mongoose.model("Delegate", DelegateSchema, "Delegates");

export default DelegateModel;
