import dotenv from 'dotenv'
import express from "express";
import cors from "cors"
import process from 'process'
import postRoutes from './routes/PostRoutes.js';
import mongoose from "mongoose";
import path from 'path';
import { fileURLToPath } from 'url';

// Load backend env from backend/.env.
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '.env') });

// Express app bootstrap.
const PORT = process.env.PORT || 5000
const app = express()

const uri = process.env.MONGODB_URI;
const dbName = process.env.DB_NAME;

app.use(cors())
app.use(express.json())

// Connect to MongoDB once at startup.
try {
  await mongoose.connect(uri, {
    dbName:  dbName
  });
  console.log(`Connected to ${dbName} database`);
} catch (err) {
  console.error(err);
}

app.use("/api", postRoutes);

// Gracefully close DB connection on Ctrl+C.
process.on('SIGINT', async () => {
  try {
    await mongoose.disconnect();
    console.log('MongoDB connection closed due to app termination');
  } catch (err) {
    console.error('Error closing MongoDB connection:', err);
  } finally {
    process.exit(0);
  }
});

app.listen(PORT, () => {
  console.log(`Listening on port : ${PORT}`)
})
