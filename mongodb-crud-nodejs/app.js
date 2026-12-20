import { connectToDatabase } from './db-connection.js'

const dbname = "bank"
const collection_name = "accounts"
 


const sampleAccount = {
 account_holder: "Linus Torvalds",
 account_id: "MDB829001337",
 account_type: "checking",
 balance: 50352434,
}

const sampleAccounts = [
 {
   account_id: "MDB011235813",
   account_holder: "Ada Lovelace",
   account_type: "checking",
   balance: 60218,
 },
 {
   account_id: "MDB829000001",
   account_holder: "Muhammad ibn Musa al-Khwarizmi",
   account_type: "savings",
   balance: 267914296,
 },
]

const main = async () => {
 let client
 try {
   client = await connectToDatabase()
   const accountsCollection = client.db(dbname).collection(collection_name)
   // insertOne method is used here to insert the sampleAccount document
   let result = await accountsCollection.insertOne(sampleAccount)
   console.log(`Inserted document: ${result.insertedId}`)
   let resultMany = await accountsCollection.insertMany(sampleAccounts)
   console.log(`Inserted ${resultMany.insertedCount} documents`)
   console.log(resultMany)

   const findAccountByAccountId = await accountsCollection.findOne({account_id: "MDB829000001"});
   console.log(`Account Name = ${findAccountByAccountId.account_holder}` )

   const updateResult = await accountsCollection.updateOne({account_id: "MDB829000001"}, {$inc: {balance: 1000}})
   console.log(`Result = ${updateResult}`)
   
 } catch (err) {
   console.error(`Error inserting document: ${err}`)
 } finally {
   if (client) {
     await client.close()
   }
 }
}
 
main()