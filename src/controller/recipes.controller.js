const recipeModel = require('../module/recipes.module')

exports.createRecipe = async (req, res) =>{
    try{
    const {title, ingredients, instructions, category, createdAt} = req.body

    const recipeExist = await recipeModel.findOne({title})

    if(recipeExist){
        return res.status(401).json({
            message: "Recipe Exist"
        })
    }

    const newRecipe = new recipeModel({title, ingredients, instructions, category, createdAt})
    await newRecipe.save()

    res.status(201).json({
        message: 'Recipe Created succesfully',
        Recipe : {
            id : newRecipe._id,
            title,
            ingredients,
            instructions,
            category,
            createdAt
        }
    })
}catch(err){
    res.status(400).json({message:"Invalid", error: err.message})
    }
}

exports.getAllRecipes = async (req, res) =>{
    try{
        const recipes = await recipeModel.find().skip(0).limit(10)

        res.status(200).json({
            message:"Recipes founded",
            recipes
        })

    }catch(err){
        res.status(401)
        .json({
            message: "Invalid",
            error : err.message
        })
    }
}

exports.getRecipeById = async (req, res) =>{
    try{
        const id = req.params.id

       const recipe = await recipeModel.findById(id)
       
        if(!recipe){
            return res.status(404).json({message:"Not Found"})
        }

       res.status(200).json({
        message: 'Recipe found successfully',
        recipe
       })
       
    }catch(err){
        res.status(400).json({
            message:'Invalid',
            error: err.message
        })
    }
}

exports.updateRecipe = async (req, res) =>{
    try{
        const id = req.params.id

        const updateRecipe = await recipeModel.findByIdAndUpdate( 
            id,
            req.body,
            {new: true, runValidators: true}
        )

        if(!updateRecipe){
            return res.status(404).json({ message: "Recipe not found" })
        }

        res.status(201).json({
            message:"Recipe is updated",
            updateRecipe
        })

    }catch(err){
        res.status(400).json({
            message:"Invalid",
            error: err.message
        })
    }
}

exports.deleteRecipe = async (req, res) =>{
    try{
        const id = req.params.id

        const deleteRecipe = await recipeModel.findByIdAndDelete(id)

        if(!deleteRecipe){
            return res.status(404).json({message:'error while deleting'})
        }

        res.status(200).json({
            message:"deleted successfully",
            deleteRecipe
        })

    }catch(err){
        res.status(400).json({
            message:"Invalid",
            error: err.message
        })
    }
}