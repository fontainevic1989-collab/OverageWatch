import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertOverageRecordSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get("/api/overages", async (req, res) => {
    try {
      const sortOrder = (req.query.sort as "asc" | "desc") || "desc";
      const county = req.query.county as string | undefined;
      
      let records;
      if (county && county !== "all") {
        records = await storage.getOverageRecordsByCounty(county);
      } else {
        records = await storage.getAllOverageRecords(sortOrder);
      }
      
      res.json(records);
    } catch (error) {
      console.error("Error fetching overage records:", error);
      res.status(500).json({ error: "Failed to fetch overage records" });
    }
  });

  app.get("/api/overages/:id", async (req, res) => {
    try {
      const record = await storage.getOverageRecordById(req.params.id);
      if (!record) {
        return res.status(404).json({ error: "Overage record not found" });
      }
      res.json(record);
    } catch (error) {
      console.error("Error fetching overage record:", error);
      res.status(500).json({ error: "Failed to fetch overage record" });
    }
  });

  app.post("/api/overages", async (req, res) => {
    try {
      const validationResult = insertOverageRecordSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: fromZodError(validationResult.error).message 
        });
      }

      const record = await storage.createOverageRecord(validationResult.data);
      res.status(201).json(record);
    } catch (error) {
      console.error("Error creating overage record:", error);
      res.status(500).json({ error: "Failed to create overage record" });
    }
  });

  app.patch("/api/overages/:id", async (req, res) => {
    try {
      const record = await storage.updateOverageRecord(req.params.id, req.body);
      if (!record) {
        return res.status(404).json({ error: "Overage record not found" });
      }
      res.json(record);
    } catch (error) {
      console.error("Error updating overage record:", error);
      res.status(500).json({ error: "Failed to update overage record" });
    }
  });

  app.delete("/api/overages/:id", async (req, res) => {
    try {
      await storage.deleteOverageRecord(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting overage record:", error);
      res.status(500).json({ error: "Failed to delete overage record" });
    }
  });

  return httpServer;
}
