require('dotenv').config()
const app = require('./src/app')

const PORT = 3000

// db
const connectDb = require('./src/config/db')

connectDb()

app.listen(PORT,()=>{
    console.log(`server is runing on ${PORT}`);
})