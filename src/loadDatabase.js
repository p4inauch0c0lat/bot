import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

export default async function loadDatabase() {
  const db = await open({
    filename: './data.sqlite',
    driver: sqlite3.Database,
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS public (
      guild TEXT PRIMARY KEY,
      statut TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS cmdperm (
      guild TEXT NOT NULL,
      command TEXT NOT NULL,
      perm TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS whitelist (
      id TEXT PRIMARY KEY
    );
    CREATE TABLE IF NOT EXISTS owner (
      id TEXT PRIMARY KEY
    );
    CREATE TABLE IF NOT EXISTS permissions (
      guild TEXT NOT NULL,
      id TEXT NOT NULL,
      perm TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS logs (
      guild TEXT NOT NULL,
      type TEXT NOT NULL,
      channel TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS punishments (
      guild TEXT NOT NULL,
      user TEXT NOT NULL,
      type TEXT NOT NULL,
      reason TEXT NOT NULL,
      date TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS antiraid (
      guild TEXT PRIMARY KEY,
      antiban TEXT DEFAULT 'off',
      antieveryone TEXT DEFAULT 'off',
      antihere TEXT DEFAULT 'off',
      antilink TEXT DEFAULT 'off',
      antispam TEXT DEFAULT 'off'
    );
    CREATE TABLE IF NOT EXISTS confess (
      guild TEXT PRIMARY KEY,
      channel TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS joinsettings (
      guild TEXT PRIMARY KEY,
      channel TEXT,
      message TEXT
    );
    CREATE TABLE IF NOT EXISTS ghostping (
      guild TEXT PRIMARY KEY,
      channel TEXT NOT NULL
    );
  `);

  return db;
}
