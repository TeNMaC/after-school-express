
const express = require('express')
const database = require('../database')

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const teachers = await database.collection('teacher')
      .find({}, { projection: { _id: 0 } })
      .sort({ id: 1 })
      .toArray()

    res.json(teachers)
  } catch (error) {
    console.error('Failed to retrieve teachers:', error.message)
    res.status(500).json({ error: 'Failed to retrieve teachers' })
  }
})

router.get('/:id/lessons', async (req, res) => {
  const id = Number(req.params.id)

  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ error: 'Invalid teacher ID' })
  }

  try {
    const teacher = await database.collection('teacher').findOne({ id })

    if (!teacher) {
      return res.status(404).json({ error: 'Teacher not found' })
    }

    const lessons = await database.collection('lesson')
      .find(
        { id: { $in: teacher.lessonIds } },
        { projection: { _id: 0 } }
      )
      .sort({ id: 1 })
      .toArray()

    res.json({
      teacher: {
        id: teacher.id,
        firstName: teacher.firstName,
        lastName: teacher.lastName
      },
      lessons
    })
  } catch (error) {
    console.error('Failed to retrieve teacher lessons:', error.message)
    res.status(500).json({ error: 'Failed to retrieve teacher lessons' })
  }
})

module.exports = router
