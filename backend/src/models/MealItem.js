import mongoose from "mongoose";

const mealItemSchema = new mongoose.Schema({
  name: String,
  category: String,
  type: String,
  calories: Number,
  protein: Number,
  carbs: Number,
  fat: Number,
  tags: [String],
});

export default mongoose.model("MealItem", mealItemSchema);