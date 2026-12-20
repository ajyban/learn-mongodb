import {MongoClient} from 'mongodb'
import 'dotenv/config';

console.log(process.env.MONGO_URI);

export async function connectToDatabase() {
    const client = new MongoClient(process.env.MONGO_URI)
    return await client.connect().catch(console.error)

}
