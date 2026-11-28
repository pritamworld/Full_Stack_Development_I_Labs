const mongoose = require("mongoose");

const MovieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    year: {
      type: Number,
      min: 1888,
    },
    director: {
      type: String,
      required: true,
    },
    genres: [{ type: String }],
    rating: {
      type: Number,
      min: 0,
      max: 10,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Movie", MovieSchema);
