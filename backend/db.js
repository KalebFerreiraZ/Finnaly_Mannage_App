import { MongoClient } from "mongodb";
import "dotenv/config";

const uri = process.env.MONGODB_URI;

if (!uri) {
    throw new Error("A variável MONGODB_URI não foi definida no arquivo .env");
}

const client = new MongoClient(uri);

await client.connect();

console.log("Conectado ao MongoDB!");

const db = client.db("sample_mflix");
const dbSeg = client.db('H_segurança')
const dbCombustivel = client.db('H_consumo')
const dbFrota = client.db('H_Frota')
export default db;
export { dbCombustivel, dbSeg, dbFrota }