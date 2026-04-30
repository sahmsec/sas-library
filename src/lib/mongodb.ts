import { Db, type Document, MongoClient } from "mongodb";

const mongoUri =
  process.env.MONGODB_URI ??
  process.env.AUTH_DB_URI ??
  "mongodb://127.0.0.1:27017/e-library";
const databaseName = process.env.MONGODB_DB_NAME ?? "e-library";

let client: MongoClient | null = null;
let database: Db | null = null;

export function getMongoClient() {
  if (!client) {
    client = new MongoClient(mongoUri);
  }

  return client;
}

export function getDb() {
  if (!database) {
    database = getMongoClient().db(databaseName);
  }

  return database;
}

export function getCollection<T extends Document = Document>(name: string) {
  return getDb().collection<T>(name);
}
