import { Db, MongoClient } from "mongodb";

let client: MongoClient | null = null;
let dB: Db | null = null;

/**
 * Conecta a MongoDB Atlas con la base de datos "nebrija"
 * usando las credenciales del usuario gvazquezs.
 */
export const connectMongoDB = async (): Promise<void> => {
  try {
    const mongoUrl = process.env.MONGO_URL;
    if(mongoUrl) {
    const dbName = "nebrija";

    client = new MongoClient(mongoUrl);
    await client.connect();
    dB = client.db(dbName);

    console.log("✅ Connected to MongoDB at db:", dbName);
    }

  } catch (error) {
    console.error("❌ Error al conectar con MongoDB:", error);
    throw error; // lanza el error para que index.ts lo capture
  }
};

export const getDb = (): Db => {
  if (!dB) {
    throw new Error("❌ Database not initialized. Call connectMongoDB() first.");
  }
  return dB;
};

// (opcional) cerrar la conexión al apagar el servidor
export const closeMongoDB = async (): Promise<void> => {
  if (client) {
    await client.close();
    client = null;
    dB = null;
  }
};
