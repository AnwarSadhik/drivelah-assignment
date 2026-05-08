import sqlite3 from "sqlite3";
import fs from "fs";
import path from "path";
import { logger } from "../utils/logger";

const dbPath = path.resolve(__dirname, "./settlements.db");

export const db = new sqlite3.Database(dbPath);
// const schemaPath = path.resolve(__dirname, "./schema.sql");
const schemaPath = path.resolve(process.cwd(), "src/db/schema.sql");
const schema = fs.readFileSync(schemaPath, "utf-8");

db.exec(schema, (err) => {
  if (err) {
    console.error("Failed to initialize database", err);
  } else {
    logger.info("SQLite database initialized");
  }
});