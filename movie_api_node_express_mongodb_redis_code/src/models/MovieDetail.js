import mongoose from "mongoose";
const schema = new mongoose.Schema(
  {
    movieId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Movie",
      required: true,
      unique: true,
      index: true,
    },
    budget: Number,
    boxOffice: Number,
    language: String,
    country: String,
    awards: [String],
    productionCompany: String,
  },
  { 
    timestamps: true 
  },
);
export const MovieDetail = mongoose.model("MovieDetail", schema);
