import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import notesRoutes from "./routes/notesRoutes.js";


const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connect (replace local URL with your Atlas connection string)
mongoose.connect("mongodb+srv://Maxadmin:Bladerunner2049@maxcluster.noso9s7.mongodb.net/notesApp?retryWrites=true&w=majority")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.use("/auth", authRoutes);
app.use("/notes",notesRoutes);

app.get("/", (req, res) => {
  res.send("Notes App Backend Running!");
});

app.listen(5000, () => console.log("Server running on port 5000"));
