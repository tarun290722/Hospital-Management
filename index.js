const express = require("express");
require("dotenv").config();
const mongoose = require("mongoose");
const { userModel } = require("./doctorModel");
const { paitent } = require("./patietModel");

const app = express();
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB is connceted");
  })
  .catch((err) => {
    console.log("MongoDb is not connected", err);
  });

app.get("/", (req, res) => {
  res.send("server response successfully");
});

app.post("/paitent", async (req, res) => {
  const { name, disease, wardNumber, admittedDate } = req.body;
  const data = new paitent({
    name: name,
    disease: disease,
    wardNumber: wardNumber,
    admittedDate: admittedDate,
  });
  data
    .save()
    .then(() => {
      res.send({
        status: 1,
        message: "Enquiry saved successfully",
      });
    })
    .catch((err) => {
      res.send({
        status: 0,
        message: "Error while saving enquiry",
        error: err,
      });
    });
});

app.get("/view", async (req, res) => {
  const list = await paitent.find();
  res.status(200).json({
    status: 1,
    message: "Enquiry list",
    data: list,
  });
});

app.delete("/paitentList/:id", async (req, res) => {
  const paitentId = req.params.id;
  const deleteId = await paitent.deleteOne({ _id: paitentId });
  res.send({
    status: 1,
    message: "paitent data deleted successfully",
    id: paitentId,
    delRes: deleteId,
  });
});

app.put("/update/:id", async (req, res) => {
  const paitentUpdate = req.params.id;
  const update = await paitent.updateOne(
    { _id: paitentUpdate },
    { $set: { name: "Tarun Sharma
      " } }
  );
  res.send({
    status: 1,
    message: "paitent update successfully",
    id: paitentUpdate,
    delRes: update,
  });
});

app.listen(process.env.PORT, () => {
  console.log("server start on port " + process.env.PORT);
});

