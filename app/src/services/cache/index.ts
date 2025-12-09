// import SQLite, { SQLiteDatabase } from 'react-native-sqlite-storage';


// SQLite.enablePromise(true);


// let _db: SQLiteDatabase | null = null;


// export async function getDB(): Promise<SQLiteDatabase> {
// if (_db) return _db;
// _db = await SQLite.openDatabase({ name: 'offline_app.db', location: 'default' });
// await createTables(_db);
// return _db;
// }


// export async function createTables(db: SQLiteDatabase) {
// await db.executeSql('PRAGMA foreign_keys = ON;');


// await db.executeSql(`
// CREATE TABLE IF NOT EXISTS loads (
// local_id TEXT PRIMARY KEY,
// server_id INTEGER,
// load_weight TEXT NOT NULL,
// loaded_at TEXT NOT NULL,
// reference_no INTEGER NOT NULL,
// ticket_id INTEGER NOT NULL,
// status TEXT NOT NULL DEFAULT 'pending', -- 'pending' | 'synced' | 'failed'
// created_at TEXT NOT NULL,
// updated_at TEXT NOT NULL
// );
// `);


// await db.executeSql(`
// CREATE TABLE IF NOT EXISTS outbox (
// id INTEGER PRIMARY KEY AUTOINCREMENT,
// local_id TEXT NOT NULL, -- references loads.local_id
// method TEXT NOT NULL, -- 'POST' | 'PUT' | 'DELETE'
// endpoint TEXT NOT NULL, -- e.g. '/loads'
// body TEXT NOT NULL, -- JSON string; should include local_id
// headers TEXT, -- JSON string (optional)
// try_count INTEGER NOT NULL DEFAULT 0,
// last_error TEXT,
// created_at TEXT NOT NULL
// );
// `);


// await db.executeSql('CREATE INDEX IF NOT EXISTS idx_outbox_created_at ON outbox (created_at);');
// }