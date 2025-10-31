import { Router } from "express";
import { getDb } from "./mongo";
import { ObjectId } from "mongodb";

const router = Router();
const coleccion = () => getDb().collection("books");


// POST /api/books
router.post("/", async (req, res) => {
  try {
    const now = new Date();
    const newTitle = req.body?.title;
    const newAuthor = req.body?.author;
    const newPages = req.body?.pages;
        if (
      newTitle &&
      newAuthor &&
      typeof newTitle === "string" &&
      typeof newAuthor === "string"
    ) {

    const book = {
        ...req.body,
        createdAt: now,
        updatedAt: now,
    };
      const result = await coleccion().insertOne(book);
      const idMongo = result.insertedId;
      const libroCreado = await coleccion().findOne({ _id: idMongo });
      res.status(201).json(libroCreado);
    } else {
      res.status(400).json({ message: "Invalid input body" });
    }
  } catch (err) {
    res.status(400).json(err);
  }
});

// GET /api/books
router.get("/", async (_req, res) => {
  try {
    const books = await coleccion().find().toArray();
    res.status(200).json(books);
  } catch (err) {
    res.status(500).json({ message: "Internal server error" });
  }
});

// PUT /api/books/:id

router.put("/:id", async (req, res) => {
  try {
    const now = new Date();
    const id = req.params?.id;
    const { title, author, pages } = req.body;

    if (title !== undefined && typeof title !== "string") {
      return res.status(400).json({ message: "title must be a string" });
    }
    if (author !== undefined && typeof author !== "string") {
      return res.status(400).json({ message: "author must be a string" });
    }
    if (pages !== undefined && typeof pages !== "number") {
      return res.status(400).json({ message: "pages must be a number" });
    }

    // Si el body está vacío (no hay campos para actualizar)
    if (title === undefined && author === undefined && pages === undefined) {
      return res.status(400).json({ message: "At least one field must be provided" });
    }

    else{
    // Actualizamos los campos recibidos + updatedAt
    const toUpdate = {
      ...req.body,
      updatedAt: now,
    };

    // findOneAndUpdate devuelve el documento actualizado directamente
    const result = await coleccion().updateOne(
      { _id: new ObjectId(id) },
      { $set: toUpdate });

    if(!result) res.status(404).json({message: "Not found"});

    const bookact = await coleccion().findOne({_id: new ObjectId(id)});

    res.status(200).json(bookact);
    }


  } catch (err) {
    res.status(500).json({ message: "Internal server error" });
  }
});


// DELETE /api/books/:id
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    if (!ObjectId.isValid(id)) return res.status(404).json({ message: "Not found" });

    const result = await coleccion().deleteOne({ _id: new ObjectId(id) });
    if (result.deletedCount !== 1) return res.status(404).json({ message: "Not found" });

    res.status(200).json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
