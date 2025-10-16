import {createContext, useEffect, useState } from "react";
import backend_url from "../api/url.js";
export const NoteContext = createContext();

export const NoteProvider = ({children})=>{ 
    const[notes,setnotes] = useState([]);
const [loading,setloading] = useState(true);
const getnotes = async() =>{
    setloading(true);
    try{
        const response = await backend_url.get("/get-note");
        setnotes(response.data)
    }
    catch(error){
     console.error("Error fetching notes:",error)
    }
    finally{
        setloading(false);
    }
}

useEffect(()=>{
    getnotes();
},[])

const createnote = async(note) =>{
     const res = await backend_url.post("/create-note",note);
     setnotes([res.data,...notes])
}
const updatenote = async(id,updatenote) =>{
    const res = await backend_url.put(`/update-note/${id}`,updatenote)
    setnotes(notes.map((note)=>{
        return note._id===id ? res.data:note}))
}
const deletenote = async(id) =>{
    await backend_url.delete(`/delete-note/${id}`)
    setnotes(notes.filter((n)=>{
        return n._id !== id
    }))
}
return(
    <NoteContext.Provider value={{notes,loading,createnote,updatenote,deletenote}}>
        {children} 
    </NoteContext.Provider>
    )
}