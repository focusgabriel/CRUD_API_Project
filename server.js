/** @format */

const User = require("./models/User");
const mongoose = require("mongoose");
const express = require("express");
require("dotenv").config();

const mongo_uri = process.env.MONGO_URI;
console.log(process.env.MONGO_URI);

const app = express();
const PORT = 3000;
app.use(express.json());
app.post("/users", async (req, res) => {
  console.log("👉 WHAT THE SERVER SEES:", req.body);
  try {
    // Create a new instance of the User model with data from the request body
    const newUser = new User([
      {
        name: req.body.name,
        email: req.body.email,
        age: req.body.age,
      },
    ]);

    // Save it to the database
    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

app.get("/getUsers", async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.put("/getUsers/:id", async (req, res) => {
  try {
    const updateUser = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updateUser) {
      return res.status(400).json({ message: "User not found" });
    }
    res.status(200).json(updateUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

app.delete("/getUsers/:id", async (req, res) => {
  try {
    const deleteUser = await User.findByIdAndDelete(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!deleteUser) {
      return res.status(400).json({ message: "User not found" });
    }
    res.status(200).json(deleteUser);
  } catch (error) {
    console.log({ message: error.message });
  }
});
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:%s`, PORT);
});

mongoose
  .connect(mongo_uri)
  .then(() => console.log("Connection Connected"))
  .catch(() => console.log("Connection Failed"));
