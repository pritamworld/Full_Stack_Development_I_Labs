import { connectMongo, disconnectMongo } from "../db/mongo.js";
import { Movie } from "../models/Movie.js";
import { MovieDetail } from "../models/MovieDetail.js";
await connectMongo();
await MovieDetail.deleteMany({});
await Movie.deleteMany({});

// Seed the database with initial movie and movie detail data
const movies = await Movie.insertMany([
  {
    title: "The Matrix",
    year: 1999,
    genres: ["Action", "Sci-Fi"],
    director: "The Wachowskis",
    rating: 8.7,
    runtimeMinutes: 136,
    description: "A hacker discovers a hidden reality.",
  },
  {
    title: "Inception",
    year: 2010,
    genres: ["Action", "Sci-Fi", "Thriller"],
    director: "Christopher Nolan",
    rating: 8.8,
    runtimeMinutes: 148,
    description: "A team enters dreams.",
  },
  {
    title: "Interstellar",
    year: 2014,
    genres: ["Adventure", "Drama", "Sci-Fi"],
    director: "Christopher Nolan",
    rating: 8.7,
    runtimeMinutes: 169,
    description: "Explorers travel through a wormhole.",
  },
  {
    title: "The Dark Knight",
    year: 2008,
    genres: ["Action", "Crime", "Drama"],
    director: "Christopher Nolan",
    rating: 9.0,
    runtimeMinutes: 152,
    description: "Batman faces the Joker.",
  },
  {
    title: "Pulp Fiction",
    year: 1994,
    genres: ["Crime", "Drama"],
    director: "Quentin Tarantino",
    rating: 8.9,
    runtimeMinutes: 154,
    description: "The lives of two mob hitmen, a boxer, and a gangster's wife intertwine.",
  },
  {
    title: "Fight Club",
    year: 1999,
    genres: ["Drama"],
    director: "David Fincher",
    rating: 8.8,
    runtimeMinutes: 139,
    description: "An insomniac office worker and a soap maker form an underground fight club.",
  },
  {
    title: "The Lord of the Rings: The Fellowship of the Ring",
    year: 2001,
    genres: ["Adventure", "Drama", "Fantasy"],
    director: "Peter Jackson",
    rating: 8.8,
    runtimeMinutes: 178,
    description: "A hobbit sets out on a journey to destroy a powerful ring.",
  },
  {
    title: "The Lord of the Rings: The Two Towers",
    year: 2002,
    genres: ["Adventure", "Drama", "Fantasy"],
    director: "Peter Jackson",
    rating: 8.7,
    runtimeMinutes: 179,
    description: "The fellowship continues its quest to destroy the One Ring.",
  },
  {
    title: "The Lord of the Rings: The Return of the King",
    year: 2003,
    genres: ["Adventure", "Drama", "Fantasy"],
    director: "Peter Jackson",
    rating: 8.9,
    runtimeMinutes: 201,
    description: "The final confrontation with Sauron and the destruction of the One Ring.",
  },
  {
    title: "The Shawshank Redemption",
    year: 1994,
    genres: ["Drama"],
    director: "Frank Darabont",
    rating: 9.3,
    runtimeMinutes: 142,
    description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
  },
]);


// Seed movie details for each movie
await MovieDetail.insertMany(
  movies.map((m) => ({
    movieId: m._id,
    budget: 100000000,
    boxOffice: 500000000,
    language: "English",
    country: "USA",
    awards: ["Example Award"],
    productionCompany: "Example Studio",
  })),
);

console.log(`Seeded ${movies.length} movies`);
await disconnectMongo();
