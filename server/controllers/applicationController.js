import mongoose from "mongoose";
import Application from "../models/Application.js";

const ALLOWED_STATUSES = ["Applied", "OA", "Interview", "Offer", "Rejected"];

// Helper to escape special regex characters in user search input
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// GET all applications (supports optional ?status= and ?search= filters)
export const getApplications = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const filter = {};

    if (status && status !== "All") {
      if (!ALLOWED_STATUSES.includes(status)) {
        return res.status(400).json({ message: "Invalid status filter value" });
      }
      filter.status = status;
    }

    if (search && search.trim()) {
      const safeSearch = escapeRegex(search.trim().slice(0, 100));
      filter.$or = [
        { company: { $regex: safeSearch, $options: "i" } },
        { role: { $regex: safeSearch, $options: "i" } },
      ];
    }

    const applications = await Application.find(filter).sort({ createdAt: -1 });
    res.status(200).json(applications);
  } catch (error) {
    next(error);
  }
};

// POST create a new application
export const createApplication = async (req, res, next) => {
  try {
    const { company, role, status, stipend, notes } = req.body;
    const application = await Application.create({
      company,
      role,
      status,
      stipend,
      notes,
    });
    res.status(201).json(application);
  } catch (error) {
    next(error);
  }
};

// PATCH update status or details of an application
export const updateApplication = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid application ID" });
    }

    // Whitelist allowed fields to prevent unintended mass assignment
    const allowedFields = ["company", "role", "status", "stipend", "notes"];
    const updates = {};
    for (const key of allowedFields) {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key];
      }
    }

    const updated = await Application.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({ message: "Application not found" });
    }

    res.status(200).json(updated);
  } catch (error) {
    next(error);
  }
};

// DELETE remove an application
export const deleteApplication = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid application ID" });
    }

    const deleted = await Application.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: "Application not found" });
    }

    res.status(200).json({ message: "Application deleted successfully", id });
  } catch (error) {
    next(error);
  }
};