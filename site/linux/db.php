<?php
// Sign-ups live in one SQLite file inside data/, which Apache refuses to serve.
function signups_db(): PDO {
  $db = new PDO("sqlite:" . __DIR__ . "/data/signups.sqlite");
  $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
  $db->exec("CREATE TABLE IF NOT EXISTS inbox (id INTEGER PRIMARY KEY AUTOINCREMENT, ts INTEGER NOT NULL, name TEXT, email TEXT NOT NULL, company TEXT, interest TEXT, message TEXT, page TEXT)");
  return $db;
}
