import React, { useContext, useState } from 'react'
import './createnote.css'
import { NoteContext } from '../contex/NoteContext';
function Createnote() {
  const {createnote} = useContext(NoteContext)
  const [title,settitle] = useState("")
  const [content,setcontent] = useState("")
  function handlesubmit(e){
     e.preventDefault()
     if(!title || !content){
      return
     }
     createnote({title,content})
     settitle("")
     setcontent("")
  }
  return (
    <form onSubmit={handlesubmit}>
  <div className="create-note-container">
  <div className="create-note-box">
    <h2>Create a New Note</h2>
    <input type="text" placeholder="Title" value={title}
     onChange={(e)=>settitle(e.target.value)}/>
    <textarea rows="4" placeholder="Write your note here..." value={content}
     onChange={(e)=>setcontent(e.target.value)}></textarea>
    <button type='submit'>Add Note</button>
  </div>
</div>
</form>
  )
}
export default Createnote