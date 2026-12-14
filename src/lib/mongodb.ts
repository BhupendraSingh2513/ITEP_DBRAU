import mongoose, { Mongoose } from "mongoose";

function resolveMongoUri(): string {
  const raw = (
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/itep_dbrau_agra"
  ).trim();

  // Guard against accidental duplicated scheme prefix (e.g. "mongodb:mongodb+srv://")
  const normalized = raw.startsWith("mongodb:mongodb+srv://")
    ? raw.replace(/^mongodb:/, "")
    : raw;

  if (
    !normalized.startsWith("mongodb://") &&
    !normalized.startsWith("mongodb+srv://")
  ) {
    throw new Error(
      'Invalid MONGODB_URI scheme: expected URI to start with "mongodb://" or "mongodb+srv://".'
    );
  }

  return normalized;
}

interface MongooseCache {
  conn: Mongoose | null;
  promise: Promise<Mongoose> | null;
}

declare global {
  // eslint-disable-next-line no-var
  var mongooseCache: MongooseCache | undefined;
}

const cached: MongooseCache = global.mongooseCache ?? {
  conn: null,
  promise: null,
};

if (!global.mongooseCache) {
  global.mongooseCache = cached;
}

/**
 * Establishes and caches a Mongoose connection pool across Next.js server invocations.
 */
export async function connectDB(): Promise<Mongoose> {
  if (cached.conn && cached.conn.connection.readyState === 1) {
    return cached.conn;
  }

  if (cached.conn && cached.conn.connection.readyState !== 1) {
    cached.conn = null;
    cached.promise = null;
  }

  if (!cached.promise) {
    const uri = resolveMongoUri();
    cached.promise = mongoose.connect(uri, {
      bufferCommands: false,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 8000,
      connectTimeoutMS: 8000,
      socketTimeoutMS: 30000,
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    cached.conn = null;
    console.error("MongoDB connection error:", error);
    throw error;
  }

  return cached.conn;
}
