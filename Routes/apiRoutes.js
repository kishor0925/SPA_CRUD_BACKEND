const Data = require("../model/User");
const express = require("express");
const router = express.Router();

router.post("/upload", async (req, res) => {
  try {
    const data = req.body;
    const result = await Data.create(data);
    res.send(result);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

router.get("/get", async (req, res) => {
  try {
    const result = await Data.find();
    res.send(result);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

router.put("/update/:id", async (req, res) => {
  try {
    const data = req.body;
    const id = req.params.id;

    const result = await Data.findByIdAndUpdate(id, data, { new: true });
    res.send(result);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

router.delete("/del/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const result = await Data.findByIdAndDelete(id);
    res.send(result);
  } catch (error) {
    res.send(error.message);
  }
});

module.exports = router;
