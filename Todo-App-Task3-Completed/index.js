import express from "express";
import "dotenv/config";
import mongoose from "mongoose";

const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 120,
  },
  description: {
    type: String,
    default: "",
    trim: true,
    maxlength: 1000,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

const Todo = mongoose.models.Todo || mongoose.model("Todo", todoSchema);

let databaseConnection;

async function connectToDatabase(req, res, next) {
  try {
    if (mongoose.connection.readyState === 1) {
      return next();
    }

    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is not configured. Add it to your .env file or Vercel environment variables.");
    }

    if (!databaseConnection) {
      databaseConnection = mongoose.connect(process.env.MONGO_URI).catch((error) => {
        databaseConnection = null;
        throw error;
      });
    }

    await databaseConnection;
    next();
  } catch (error) {
    next(error);
  }
}

app.use(connectToDatabase);

app.get("/", async (req, res, next) => {
  try {
    const todos = await Todo.find().sort({ date: -1 });
    res.render("home", { todos });
  } catch (error) {
    next(error);
  }
});

app.post("/todo", async (req, res, next) => {
  try {
    const title = typeof req.body.title === "string" ? req.body.title.trim() : "";
    const description = typeof req.body.description === "string" ? req.body.description.trim() : "";

    if (!title) {
      return res.status(400).send("Todo title is required.");
    }

    await Todo.create({ title, description });
    res.redirect("/");
  } catch (error) {
    next(error);
  }
});

app.post("/todo/:id", async (req, res, next) => {
  try {
    const title = typeof req.body.title === "string" ? req.body.title.trim() : "";
    const description = typeof req.body.description === "string" ? req.body.description.trim() : "";

    if (!title) {
      return res.status(400).send("Todo title is required.");
    }

    await Todo.findByIdAndUpdate(
      req.params.id,
      { title, description },
      { runValidators: true }
    );

    res.redirect("/");
  } catch (error) {
    next(error);
  }
});

app.delete("/todo/:id", async (req, res, next) => {
  try {
    await Todo.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true });
  } catch (error) {
    next(error);
  }
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).send("Something went wrong. Please check your database connection and try again.");
});

const PORT = process.env.PORT || 4000;

if (process.env.VERCEL !== "1") {
  app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
  });
}

export default app;
