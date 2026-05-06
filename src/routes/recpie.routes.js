const express = require('express')
const routes = express.Router()
const controller = require('../controller/recipes.controller')

routes.post('/createRecipe',controller.createRecipe)

routes.get('/getAllRecipes',controller.getAllRecipes)

routes.get('/getRecipeById/:id',controller.getRecipeById)

routes.put('/updateRecipe/:id',controller.updateRecipe)

routes.delete('/deleteRecipe/:id',controller.deleteRecipe)


module.exports = routes