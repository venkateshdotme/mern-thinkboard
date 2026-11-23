import express from "express";
import {
  createNote,
  deleteNote,
  getAllNotes,
  getANote,
  updateNote,
} from "../controllers/notes.controller.js";

const router = express.Router();

router.get("/", getAllNotes);

router.get("/:id", getANote);

router.post("/", createNote);

router.put("/:id", updateNote);

router.delete("/:id", deleteNote);

export default router;
