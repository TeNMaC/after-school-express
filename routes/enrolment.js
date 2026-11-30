const express = require('express')
const database = require('../database')

const router = express.Router()

router.get('/:lessonid', async (req, res) => {
  const lessonId = Number(req.params.lessonid)

  if (!Number.isInteger(lessonId) || lessonId < 1) {
    return res.status(400).json({ error: 'Invalid lesson ID' })
  }

  try {
    const lesson = await database.collection('lesson').findOne({ id: lessonId })

    if (!lesson) {
      return res.status(404).json({ error: 'Lesson not found' })
    }

    const results = await database.collection('order').aggregate([
      { $unwind: '$items' },
      { $match: { 'items.lessonId': lessonId } },
      { $group: { _id: null, purchasedSpaces: { $sum: '$items.quantity' } } }
    ]).toArray()

    res.json({ lessonId, purchasedSpaces: results[0]?.purchasedSpaces ?? 0 })
  } catch (error) {
    console.error('Failed to retrieve enrolment:', error.message)
    res.status(500).json({ error: 'Failed to retrieve enrolment' })
  }
})

module.exports = router
