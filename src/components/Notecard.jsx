import React, { useContext, useState } from 'react'
import './notecard.css'
import { NoteContext } from '../contex/NoteContext'
function Notecard({note}) {
    const {deletenote,updatenote} = useContext(NoteContext)
    const [isedit,setisedit] = useState(false)
    const [edittitle,setedittitle] = useState(note.title)
    const [editcontent,seteditcontent] = useState(note.content)
function handleedit(){
    setisedit(!isedit)
}
function handleupdate(id){
    if(edittitle.trim() === "" || editcontent.trim() ===""){
        return;
    }
    updatenote(id,{title:edittitle,content:editcontent})
    setisedit(false)
}
if(isedit){
    return(
        <div className='notecard'>
            <input type="text" className='edit-input title' onChange={(e)=>{setedittitle(e.target.value)}} value={edittitle} placeholder='Edit Title...' />
            <textarea className='edit-input content' onChange={(e)=>{seteditcontent(e.target.value)}} value={editcontent} placeholder="Edit content..."/>
            <div className='note-buttons'>
            <button className='update-btn' onClick={()=>{handleupdate(note._id)}}>Update</button>
            <button className='cancel-btn' onClick={handleedit}>Cancel</button>
            </div>
        </div>
    )
}
 if(note.title && note.content){ 
      return (
   <div className='notecard'>
     <h3 className='note-title'>{note.title}</h3>
     <p className='note-content'>{note.content}</p>
     <span className='note-date'>{new Date(note.createdAt).toLocaleString
     ("en-GB",{day:"numeric",month:"short",year:"numeric"})}</span> 
     <div className='note-actions'>
        <button className='note-btn edit' onClick={handleedit}>{isedit ? 'Update':'Edit'}</button>
        <button className='note-btn delete' onClick={()=>{deletenote(note._id)}}>Delete</button>
     </div>
   </div>
  )
}
}
export default Notecard