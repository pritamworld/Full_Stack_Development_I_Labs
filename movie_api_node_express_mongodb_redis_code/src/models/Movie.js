import mongoose from "mongoose";
const schema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    year: {
      type: Number,
      required: true,
      min: 1888,
    },
    genres: [
      {
        type: String,
        trim: true,
        index: true,
      },
    ],
    director: {
      type: String,
      trim: true,
      index: true,
    },
    rating: {
      type: Number,
      min: 0,
      max: 10,
      index: true,
    },
    runtimeMinutes: {
      type: Number,
      min: 1,
    },
    description: {
      type: String,
      trim: true,
    },
    cast: [String],
  },
  {
    timestamps: true,
  },
);

schema.index({
  title: "text",
  description: "text",
});

schema.index({
  year: -1,
  rating: -1,
});

schema.index({
  director: 1,
  year: -1,
});

export const Movie = mongoose.model("Movie", schema);
