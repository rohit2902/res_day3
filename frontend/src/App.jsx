import { useState,useEffect, use } from 'react'

import './App.css'
import axios from 'axios'

function App() {
   const [notes, setNotes] = useState([])


function fatchNotes(){
     axios.get("http://localhost:3000/api/notes")
  .then((res)=>{
    console.log(res.data.note)
     setNotes(res.data.note)
})
}

function createNote(e){
  e.preventDefault()
  const title = e.target[0].value
  const description = e.target[1].value
  axios.post("http://localhost:3000/api/notes",{
    title,description
  }).then((res)=>{
    console.log(res.data.note)
    fatchNotes()
  })
}

function handalDeleteNotes(noteid){
  axios.delete("http://localhost:3000/api/notes/"+noteid)
  .then((res)=>{
    console.log(res.data)
    fatchNotes()
  })
}

useEffect(()=>{
 fatchNotes()
},[])
  return (
   <>
   <form className='form-create' onSubmit={createNote}>
    <input name='title' type="text" placeholder='enter title' />
    <input name='description' type="text" placeholder='enter description' />
    <button>create note</button>
   </form>
   <div className="notes">
    {
      notes.map((note =>{
        return <div className="note">
                <h1>{note.title}</h1>
                <p>{note.description}</p>
                <button onClick={()=>{handalDeleteNotes(note._id)}}>delete</button>
               </div>
            }))
    }
    
   </div>

   </>
  )
}

export default App
