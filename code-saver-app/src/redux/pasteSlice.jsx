import { createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

const initialState = {
  pastes: localStorage.getItem("pastes") //basically searches for the pastes .if exists then
    ? // parses into the object,bcz local storage is key value storage
      JSON.parse(localStorage.getItem("pastes"))
    : [],
};

export const pasteSlice = createSlice({
  name: "pastes",
  initialState,
  reducers: {
    addToPastes: (state, action) => {
      const paste = action.payload; //storing the paste in variable
      state.pastes.push(paste); //adding the list in the store
      localStorage.setItem("pastes", JSON.stringify(state.pastes));
      //storing the data in the local storage
      toast("Paste created sucessfully....");
    },
    updateToPastes: (state, action) => {
      const paste = action.payload;
      const index = state.pastes.findIndex((item) => item._id === paste._id);

      if (index >= 0) {
        state.pastes[index] = paste; //updating the pastes
        localStorage.setItem("pastes", JSON.stringify(state.pastes));
        toast.success("Paste Updated");
      }
    },
    resetAllPastes: (state, action) => {
      state.pastes = []; //removing the pastes from store
      localStorage.removeItem("pastes");
      toast.success("Pastes rested sucessfully..");
    },
    removeFromPastes: (state, action) => {
      const paste = action.payload;
      console.log(paste);
      const index = state.pastes.findIndex((item) => item._id === paste._id);
      //finds the desired paste and returns the index
      //.findIndex() → this is an array method that searches through the array and returns
      // the index (position) of the first element that matches the condition.

      if (index >= 0) {
        state.pastes.splice(index, 1); //deleting the desired paste

        //updating in the local storage
        localStorage.setItem("pastes", JSON.stringify(state.pastes));
        toast.success("Paste deleted...");
      }
    },
  },
});

// Action creators are generated for each case reducer function
export const { addToPastes, updateToPastes, resetAllPastes, removeFromPastes } =
  pasteSlice.actions;

export default pasteSlice.reducer;
