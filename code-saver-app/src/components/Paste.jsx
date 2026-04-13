import React from "react";
import { useDispatch, useSelector } from "react-redux";
import  { useState, useRef, useEffect } from "react";

import "./paste.css";
import { removeFromPastes } from "../redux/pasteSlice";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import {
  FacebookShareButton,
  TwitterShareButton,
  WhatsappShareButton,
} from "react-share";
import { FaFacebook, FaTwitter, FaWhatsapp } from "react-icons/fa";


const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setSearchTerm] = useState(""); //to keep track of the search items

  const dispatch = useDispatch();

  const filterdData = pastes.filter(
    (paste) => paste.title.toLowerCase().includes(searchTerm.toLowerCase()) //.includes() is a JavaScript string method that
    // checks whether one string contains another string.
    //const title = "React Notes";

    // console.log(title.includes("React")); // ✅ true
    // console.log(title.includes("Notes")); // ✅ true
    // console.log(title.includes("react")); // ❌ false (case-sensitive)

    //here it return all the contents
    // What does "someTitle".includes("") return?

    // ✅ It always returns true — because every string technically contains the empty string at every position.
    //That means no paste is filtered out → filteredData contains all pastes.
  );

  const [openShareId, setOpenShareId] = useState(null);
  //This will track which paste’s share menu is open.
  const dropdownRef = useRef(null);

  useEffect(() => {
  function handleClickOutside(event) {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setOpenShareId(null);
    }
  }

  document.addEventListener("mousedown", handleClickOutside);
  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, []);//This listens for clicks anywhere on the page —
//if the click is not inside the dropdown area, it closes it.

  

  function handleDelete(paste) {
    dispatch(removeFromPastes(paste));
  }

  return (
    <div className="searchPage">
      <input
        type="search"
        placeholder="Search"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search"
      />

      <div>
        {filterdData.length > 0 &&
          filterdData.map((paste) => {
            //here paste is a parameter which represents the the each element of array.
            //and also filtered data is array of objects
            return (
              // always declare  key={paste._id} because this helps the react to keep track of the objects
              <div className="searchContainer" key={paste._id}>
                <div>{paste.title}</div>
                <div>{paste.content}</div>
                <div className="buttonSection">
                  <button>
                    <Link to={`/?pasteId=${paste._id}`}>Edit</Link>
                  </button>
                  <button>
                    <Link to={`/pastes/${paste._id}`}>View</Link>
                  </button>
                  <button onClick={() => handleDelete(paste)}>Delete</button>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(paste.content);
                      toast.success("Copied to clipBoard.."); //for copying to clipboard
                    }}
                  >
                    Copy
                  </button>
                  <div className="shareWrapper" ref={dropdownRef}>
                    <button
                      className="shareToggle"
                      onClick={() =>
                        setOpenShareId(
                          openShareId === paste._id ? null : paste._id
                        )
                      }
                    >
                      Share
                    </button>
                    {openShareId === paste._id && (
                      <div className="shareDropdown">
                        <FacebookShareButton
                          url={`http://localhost:3000/pastes/${paste._id}`}
                          quote={paste.title}
                        >
                          <FaFacebook size={24} color="#1877F2" />
                        </FacebookShareButton>
                        <TwitterShareButton
                          url={`http://localhost:3000/pastes/${paste._id}`}
                          title={paste.title}
                        >
                          <FaTwitter size={24} color="#1DA1F2" />
                        </TwitterShareButton>
                        <WhatsappShareButton
                          url={`http://localhost:3000/pastes/${paste._id}`}
                          title={paste.title}
                        >
                          <FaWhatsapp size={24} color="#25D366" />
                        </WhatsappShareButton>
                      </div>
                    )}
                  </div>
                </div>
                <div>{paste.createdAt}</div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default Paste;
