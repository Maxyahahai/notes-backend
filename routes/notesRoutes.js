import express from "express";
import Note from "../models/Note.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// CREATE NOTE
router.post("/", authMiddleware, async (req, res) => {
  const { title, content } = req.body;
  try {
    const newNote = new Note({
      userId: req.user.id,
      title,
      content
    });
    await newNote.save();
    res.json({ message: "Note created", note: newNote });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// GET ALL NOTES OF LOGGED-IN USER
router.get("/", authMiddleware, async (req, res) => {
  try {
    const notes = await Note.find({ userId: req.user.id });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// UPDATE NOTE
router.put("/:id", authMiddleware, async (req, res) => {
  const { title, content } = req.body;
  try {
    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { title, content },
      { new: true }
    );
    if (!note) return res.status(404).json({ error: "Note not found" });
    res.json({ message: "Note updated", note });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// DELETE NOTE
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!note) return res.status(404).json({ error: "Note not found" });
    res.json({ message: "Note deleted" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
