import React, { useEffect } from "react";
import "./home.css";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { updateToPastes } from "../redux/pasteSlice";
import { useDispatch,useSelector } from "react-redux";
import { addToPastes } from "../redux/pasteSlice";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch=useDispatch();
  const allPastes=useSelector((state)=> state.paste.pastes)//it means that ,the store has the reducer called paste,from that select the array pastes
   useEffect(()=>{
      if(pasteId){

        const paste=allPastes.find((p)=>p._id===pasteId);
        setTitle(paste.title);
        setValue(paste.content);
      }
    },[pasteId]);

  function createPaste() {
    const paste = {
      title:title,
      content:value,
      _id:pasteId||
          Date.now().toString(36),
      createdAt:new Date().toISOString(),//creates a unique id

    }
    if(pasteId){
      //if the paste is present then we must update that 
      dispatch(updateToPastes(paste));
    }else{
      //if not present then we are creating the paste
      dispatch(addToPastes(paste));
    }

    //clears the form after submoitting
    setTitle("");
    setValue("");
    setSearchParams({});
  }

  return (
    <div className="center">
      <input
        type="text"
        placeholder="enter title here"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="input"
      />

      <button onClick={createPaste}>
        {pasteId ? "Update My paste" : "Create my paste"}
      </button>

      <div>
        <textarea
          value={value}
          placeholder="Enter Content Here.."
          onChange={(e) => setValue(e.target.value)}
          rows="20"
          cols="60"
        ></textarea>
      </div>
    </div>
  );
};

export default Home;
