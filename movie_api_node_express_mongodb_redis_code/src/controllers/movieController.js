import * as s from "../services/movieService.js";

// Controller functions for handling movie-related HTTP requests
export const list = async (req, res) => res.json(await s.listMovies(req.query));

// Get a single movie by ID
export const get = async (req, res) =>
  res.json(await s.getMovie(req.params.id));

// Create a new movie
export const create = async (req, res) =>
  res.status(201).json(await s.createMovie(req.body));

// Update an existing movie by ID
export const update = async (req, res) =>
  res.json(await s.updateMovie(req.params.id, req.body));

// Delete a movie by ID
export const remove = async (req, res) => {
  await s.deleteMovie(req.params.id);
  res.status(204).send();
};

// Demonstrate the N+1 query problem
export const n1 = async (req, res) => res.json(await s.nPlusOneDemo(req.query));
