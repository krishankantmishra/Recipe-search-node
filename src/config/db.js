const mongoose = require('mongoose')

const connectDb = async () =>{
    try{
        mongoose.connect(process.env.MONGO_URI)
        console.log('connect to the db')
    }catch(err){
        console.log('error to connected the db',err)
    }
}

module.exports = connectDb