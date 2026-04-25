import express, { type Express } from "express";
import fs from "fs";
import path from "path";

const uploadDir = path.resolve(import.meta.dirname, "../..", "uploads");

export function ensureUploadDir() {
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  return uploadDir;
}

export function registerUploadStatic(app: Express) {
  const dir = ensureUploadDir();
  app.use("/uploads", express.static(dir));
}

export function getUploadDir() {
  return ensureUploadDir();
}
