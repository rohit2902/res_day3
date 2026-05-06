const express =  require("express")
const noteModal = require("./models/note.model")
const cors = require("cors")
const path = require("path")
const app = express()
app.use(express.json())
app.use(cors())
 app.use(express.static("./public"))

app.post("/api/notes", async(req,res)=>{
    const{title, description} = req.body
     const note =   await noteModal.create({
        title,description
    })
    res.status(201).json({
        message: "create note  succussfully",
        note
    })

})

app.get("/api/notes",async(req,res)=>{
    const note =await noteModal.find()
    res.status(200).json({
        message : "data fatch successfully",
        note
    })
})
app.delete("/api/notes/:index",async(req,res)=>{
    const id =req.params.index 
     await  noteModal.findByIdAndDelete(id)
       res.status(204).json({
         message : "data delete succussfully"
       })
})
app.patch("/api/notes/:index",async(req,res)=>{
    const id = req.params.index
    const{ descripation} = req.body
await    noteModal.findByIdAndUpdate(id , {descripation})

    res.status(200).json({
        message : " data updated succussfully"
    })
})

app.use("*name",(req,res)=>{
   
    res.sendFile(path.join(__dirname, "..","./public/index.html"))
})


module.exports = app