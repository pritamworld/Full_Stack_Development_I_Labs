import { Movie } from "../models/Movie.js";
import { MovieDetail } from "../models/MovieDetail.js";
import { getJson, setJson, deleteKeys } from "../utils/cache.js";

// Cache key generators for individual movies and movie lists
const key = (id) => `movie:${id}`;
const listKey = (q) => `movies:list:${JSON.stringify(q)}`;

// Service functions for handling movie-related operations
export async function listMovies(query) {
  const {
    page = 1,
    limit = 10,
    search,
    genre,
    director,
    minRating,
    maxRating,
    year,
    sort = "-year",
  } = query;
  const safeLimit = Math.min(Math.max(Number(limit) || 10, 1), 50),
    safePage = Math.max(Number(page) || 1, 1);
  const filter = {};
  if (search) filter.$text = { $search: search };
  if (genre) filter.genres = genre;
  if (director) filter.director = director;
  if (year) filter.year = Number(year);
  if (minRating || maxRating) {
    filter.rating = {};
    if (minRating) filter.rating.$gte = Number(minRating);
    if (maxRating) filter.rating.$lte = Number(maxRating);
  }
  const ck = listKey({ page: safePage, limit: safeLimit, filter, sort });
  const cached = await getJson(ck);
  if (cached) return { ...cached, cache: "HIT" };
  const skip = (safePage - 1) * safeLimit;
  const [items, total] = await Promise.all([
    Movie.find(filter).sort(sort).skip(skip).limit(safeLimit).lean(),
    Movie.countDocuments(filter),
  ]);
  const result = {
    data: items,
    pagination: {
      page: safePage,
      limit: safeLimit,
      total,
      pages: Math.ceil(total / safeLimit),
    },
  };
  await setJson(ck, result);
  return { ...result, cache: "MISS" };
}

// Get a single movie by ID, including its details
export async function getMovie(id) {
  const ck = key(id),
    cached = await getJson(ck);
  if (cached) return { ...cached, cache: "HIT" };
  const rows = await Movie.aggregate([
    { $match: { _id: id } },
    {
      $lookup: {
        from: "moviedetails",
        localField: "_id",
        foreignField: "movieId",
        as: "detail",
      },
    },
    { $unwind: { path: "$detail", preserveNullAndEmptyArrays: true } },
  ]);
  const movie = rows[0];
  if (!movie) {
    const e = new Error("Movie not found");
    e.statusCode = 404;
    throw e;
  }
  await setJson(ck, movie);
  return { ...movie, cache: "MISS" };
}

// Demonstrate the N+1 query problem
export async function nPlusOneDemo(query = {}) {
  const movies = await Movie.find(query).limit(20).lean();
  const out = [];
  for (const movie of movies) {
    const detail = await MovieDetail.findOne({ movieId: movie._id }).lean();
    out.push({ ...movie, detail });
  }
  return out;
}

// Create a new movie
export async function createMovie(p) {
  const m = await Movie.create(p);
  await deleteKeys("movies:list:*");
  return m;
}

// Update an existing movie by ID
export async function updateMovie(id, p) {
  const m = await Movie.findByIdAndUpdate(id, p, {
    new: true,
    runValidators: true,
  }).lean();
  if (!m) {
    const e = new Error("Movie not found");
    e.statusCode = 404;
    throw e;
  }
  await deleteKeys(`movie:${id}`);
  await deleteKeys("movies:list:*");
  return m;
}

// Delete a movie by ID
export async function deleteMovie(id) {
  const m = await Movie.findByIdAndDelete(id);
  if (!m) {
    const e = new Error("Movie not found");
    e.statusCode = 404;
    throw e;
  }
  await MovieDetail.deleteOne({ movieId: id });
  await deleteKeys(`movie:${id}`);
  await deleteKeys("movies:list:*");
}
