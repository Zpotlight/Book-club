import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { insertBookSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(server: Server, app: Express) {
  // === Members ===
  app.get("/api/members", (_req, res) => {
    const members = storage.getMembers();
    res.json(members);
  });

  app.get("/api/members/stats", (_req, res) => {
    const stats = storage.getMembersWithStats();
    res.json(stats);
  });

  // === Books ===
  app.get("/api/books", (_req, res) => {
    const status = _req.query.status as string | undefined;
    if (status) {
      const books = storage.getBooksByStatus(status);
      res.json(books);
    } else {
      const books = storage.getBooks();
      res.json(books);
    }
  });

  app.get("/api/books/:id", (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: "Invalid book ID" });

    const book = storage.getBookWithDetails(id);
    if (!book) return res.status(404).json({ error: "Book not found" });

    res.json(book);
  });

  app.post("/api/books", (req, res) => {
    try {
      const data = insertBookSchema.parse(req.body);

      // Check for duplicates
      if (storage.checkDuplicateBook(data.title, data.author ?? null)) {
        return res.status(409).json({ error: "A book with this title and author already exists" });
      }

      const book = storage.createBook(data);
      res.status(201).json(book);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      throw error;
    }
  });

  app.patch("/api/books/:id", (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: "Invalid book ID" });

    const existing = storage.getBook(id);
    if (!existing) return res.status(404).json({ error: "Book not found" });

    // Check for duplicate if title/author changed
    const title = req.body.title ?? existing.title;
    const author = req.body.author ?? existing.author;
    if (
      (req.body.title || req.body.author) &&
      storage.checkDuplicateBook(title, author, id)
    ) {
      return res.status(409).json({ error: "A book with this title and author already exists" });
    }

    const book = storage.updateBook(id, req.body);
    res.json(book);
  });

  app.delete("/api/books/:id", (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: "Invalid book ID" });

    storage.deleteBook(id);
    res.status(204).send();
  });

  // === Ratings ===
  app.get("/api/books/:id/ratings", (req, res) => {
    const bookId = parseInt(req.params.id);
    if (isNaN(bookId)) return res.status(400).json({ error: "Invalid book ID" });

    const ratings = storage.getRatingsForBook(bookId);
    res.json(ratings);
  });

  app.post("/api/books/:id/ratings", (req, res) => {
    const bookId = parseInt(req.params.id);
    if (isNaN(bookId)) return res.status(400).json({ error: "Invalid book ID" });

    try {
      const ratingsSchema = z.array(
        z.object({
          memberId: z.number().int().positive(),
          score: z.number().int().min(1).max(5).nullable(),
        })
      );

      const ratingsData = ratingsSchema.parse(req.body);
      storage.upsertRatings(bookId, ratingsData);

      const updatedBook = storage.getBookWithDetails(bookId);
      res.json(updatedBook);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      throw error;
    }
  });

  // === Leaderboards ===
  app.get("/api/leaderboard/books", (_req, res) => {
    const leaderboard = storage.getBooksLeaderboard();
    res.json(leaderboard);
  });

  app.get("/api/leaderboard/bookworm", (_req, res) => {
    const leaderboard = storage.getBookWormLeaderboard();
    res.json(leaderboard);
  });

  // === Dashboard ===
  app.get("/api/dashboard", (_req, res) => {
    const stats = storage.getDashboardStats();
    res.json(stats);
  });

  // === Open Library Proxy (to avoid CORS) ===
  app.get("/api/openlibrary/search", async (req, res) => {
    const query = req.query.q as string;
    if (!query) return res.status(400).json({ error: "Query required" });

    try {
      const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=8&fields=key,title,author_name,first_publish_year,cover_i,subject,number_of_pages_median`;
      const response = await fetch(url);
      const data = await response.json();
      res.json(data);
    } catch (error) {
      res.status(500).json({ error: "Failed to search Open Library" });
    }
  });

  app.get("/api/openlibrary/work/:key", async (req, res) => {
    const key = req.params.key;
    try {
      const response = await fetch(`https://openlibrary.org/works/${key}.json`);
      const data = await response.json();
      res.json(data);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch work details" });
    }
  });
}
