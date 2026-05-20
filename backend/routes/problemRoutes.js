const express = require('express')
const problems = require('../data/problems')
const router = express.Router()

router.get('/problems', (req, res) => {
    res.json(problems)
})
module.exports = router
