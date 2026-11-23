import Note from "../models/Note.js";

export const getAllNotes = async (_req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    return res.status(200).json(notes);
  } catch (error) {
    console.error("Error while retrieving data: ", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

export const getANote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.status(200).json({
      data: note,
    });
  } catch (error) {
    console.error("Error while retrieving data: ", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

export const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    const newNote = new Note({ title, content });
    const savedNote = await newNote.save();

    return res.status(201).json({
      message: "Note created successfully!",
      data: savedNote,
    });
  } catch (error) {
    console.error("Error while creating data: ", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

export const updateNote = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;

    const updatedNote = await Note.findByIdAndUpdate(
      id,
      { title, content },
      {
        new: true,
      },
    );

    if (!updatedNote) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.status(200).json({
      message: "Note updated successfully!",
      data: updatedNote,
    });
  } catch (error) {
    console.error("Error while updating data: ", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

export const deleteNote = async (req, res) => {
  try {
    const deletedNote = await Note.findByIdAndDelete(req.params.id);

    if (!deletedNote) {
      return res.json(404).json({ message: "Note not found" });
    }

    res.json({ message: "Note deleted successfully" });
  } catch (error) {
    console.error("Error while updating data: ", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
};
