const { MongoClient } = require('mongodb')

async function testConnection() {
  const client = new MongoClient(process.env.MONGODB_URI)

  try {
    await client.connect()
    await client.db('admin').command({ ping: 1 })
    console.log('The Bluetooth device iz ready to PEAR !!! ')
  } finally {
    await client.close()
  }
}

testConnection().catch(error => {
  console.error('The Bluetooth device has failed to PEAR !!! :', error.message)
  process.exitCode = 1
})