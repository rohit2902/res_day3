const app = require("./src/app")

const connectToDb = require("./src/config/database")
const noteModal = require("./src/models/note.model")
connectToDb()



app.listen(3000,()=>{
    console.log("server is start on port number 3000")
})