const { MongoClient } = require('mongodb')

const uri = process.env.MONGODB_URI
if (!uri) throw new Error('MONGODB_URI is missing. Configure it in Render Environment.')

const client = new MongoClient(uri)
const database = client.db('after_school')


module.exports = database