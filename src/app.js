const express = require('express')

const app = express()

// routes
const recipes = require('./routes/recpie.routes')

app.use(express.json())

app.use('/api/recipe',recipes)

module.exports = app