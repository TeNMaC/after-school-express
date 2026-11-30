
const database = require('./database')

const teachers = [
  {
    id: 1,
    firstName: 'Shrek',
    lastName: 'Brown',
    lessonIds: [1, 3]
  },
  {
    id: 2,
    firstName: 'Oliver',
    lastName: 'UwU',
    lessonIds: [2, 7]
  },
  {
    id: 3,
    firstName: 'Sophia',
    lastName: 'Dracula',
    lessonIds: [4, 5]
  },
  {
    id: 4,
    firstName: 'Noah',
    lastName: 'Ark',
    lessonIds: [6, 8]
  },
  {
    id: 5,
    firstName: 'Snape',
    lastName: 'wizard',
    lessonIds: [9, 10]
  }
]

async function seedTeachers() {
  for (const teacher of teachers) {
    await database.collection('teacher').updateOne(
      { id: teacher.id },
      { $set: teacher },
      { upsert: true }
    )
  }

  console.log(`${teachers.length} teachers saved successfully`)
}

seedTeachers()
  .then(() => process.exit(0))
  .catch(error => {
    console.error('Failed to save teachers:', error)
    process.exit(1)
  })
