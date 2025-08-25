import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all offers with optional filters
  app.get("/api/offers", async (req, res) => {
    try {
      const { category, role, offerType, search, school } = req.query;
      
      const filters = {
        category: category as string,
        role: role as string,
        offerType: offerType as string,
        search: search as string,
        school: school as string
      };

      // Remove undefined values
      Object.keys(filters).forEach(key => {
        if (filters[key as keyof typeof filters] === undefined) {
          delete filters[key as keyof typeof filters];
        }
      });

      const offers = await storage.getOffersByFilters(filters);
      res.json(offers);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch offers" });
    }
  });

  // Get offer by ID
  app.get("/api/offers/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const offer = await storage.getOfferById(id);
      
      if (!offer) {
        return res.status(404).json({ error: "Offer not found" });
      }
      
      res.json(offer);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch offer" });
    }
  });

  // Get all categories
  app.get("/api/categories", async (req, res) => {
    try {
      const categories = await storage.getCategories();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch categories" });
    }
  });

  // Get all user roles
  app.get("/api/roles", async (req, res) => {
    try {
      const roles = await storage.getUserRoles();
      res.json(roles);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch roles" });
    }
  });

  // Get statistics
  app.get("/api/stats", async (req, res) => {
    try {
      const { role } = req.query;
      const stats = await storage.getStats(role as string);
      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch stats" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
