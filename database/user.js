import mongoose from "mongoose";

const { Schema, model } = mongoose;

const userSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  address: { type: String, required: true },
  image: { type: String, required: true },
  info: { type: String, required: true },
}, {timestamps: true}
);

const User = model("User", userSchema);
export default User;
