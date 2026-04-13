import React, { useEffect } from "react";
import { useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { updateToPastes } from "../redux/pasteSlice";
import { useDispatch,useSelector } from "react-redux";
import { addToPastes } from "../redux/pasteSlice";

const ViewPaste = () => {

  const {id}=useParams();
  const allPastes=useSelector((state)=> state.paste.pastes);
  const paste = allPastes.filter((p)=>p._id===id)[0];
  return (
    <div className="center">
      <input
        type="text"
        placeholder="enter title here"
        value={paste.title}
        onChange={(e) => setTitle(e.target.value)}
        className="input"
        disabled
      />

      <div>
        <textarea
          value={paste.content}
          placeholder="Enter Content Here.."
          onChange={(e) => setValue(e.target.value)}
          rows="20"
          cols="60"
          disabled
        ></textarea>
      </div>
    </div>
  );
}

export default ViewPaste
