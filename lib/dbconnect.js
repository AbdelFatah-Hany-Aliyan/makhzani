import { MongoClient } from "mongodb";

let client = new MongoClient('mongodb+srv://abdulfatah_database:abod2002@cluster0.errekzx.mongodb.net/')
let clientPromise = client.connect()

export default clientPromise