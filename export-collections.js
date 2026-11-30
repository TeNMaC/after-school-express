const fs = require('node:fs/promises')
const path = require('node:path')
const database = require('./database')

async function exportCollections() {
  const destination = path.resolve(__dirname, '..', 'database-exports')
  await fs.mkdir(destination, { recursive: true })

  for (const name of ['lesson', 'order', 'teacher']) {
    const records = await database.collection(name).find({}).toArray()
    const output = path.join(destination, `${name}.json`)
    await fs.writeFile(output, JSON.stringify(records, null, 2))
    console.log(`${name}: ${records.length} records exported`)
  }
}

exportCollections()
  .then(() => process.exit(0))
  .catch(error => {
    console.error('Export failed:', error.message)
    process.exit(1)
  })
