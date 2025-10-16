import React, { useContext } from 'react'
import { NoteContext } from '../contex/NoteContext'
import Notecard from '../components/Notecard'
import './home.css'
function Home() {
  const {notes,loading} = useContext(NoteContext)
  if(loading){
    return(
      <div className='no-note'>Loading...</div>
    )
  }
  if(notes.length === 0){
    return(
      <div className='no-note'>No Notes Available</div>
    )
  }
  return (
    <div className='home-container'>
      <div className='notes-grid'>{
      notes.map((note)=>{
      return <Notecard key={note._id} note={note}/>
      })
    }
    </div>
    </div>
  )
}
export default Home