import { connectToDatabase } from './db-connection.js'

const dbname = "bank"
const collection_name = "accounts"
 


const sampleAccount = {
 account_holder: "Linus Torvalds",
 account_id: "MDB829001337",
 account_type: "checking",
 balance: 50352434,
}

const main = async () => {
 let client
 try {
   client = await connectToDatabase()
   const accountsCollection = client.db(dbname).collection(collection_name)
   // insertOne method is used here to insert the sampleAccount document
   let result = await accountsCollection.insertOne(sampleAccount)
   console.log(`Inserted document: ${result.insertedId}`)
 } catch (err) {
   console.error(`Error inserting document: ${err}`)
 } finally {
   if (client) {
     await client.close()
   }
 }
}
 
main()