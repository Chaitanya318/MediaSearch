import { createSlice } from "@reduxjs/toolkit";
import { toast, Zoom } from "react-toastify";

const rawCollection = JSON.parse(localStorage.getItem("collection")) || [];

const initialState = {
  items: rawCollection.filter((item) => item && item.id),
};

const collectionSlice = createSlice({
  name: "collection",
  initialState,
  reducers: {
    addCollection: (state, action) => {
      if (!action.payload || !action.payload.id) return;

      const alreadyExists = state.items.find(
        (item) => item.id === action.payload.id
      );

      if (!alreadyExists) {
        state.items.push(action.payload);
        localStorage.setItem("collection", JSON.stringify(state.items));
      }
    },
    removeCollection: (state, action) => {
      console.log("removed");
      
      state.items = state.items.filter((item) => item.id !== action.payload);

      localStorage.setItem("collection", JSON.stringify(state.items));
    },
    clearCollection: (state) => {
      state.items = [];
      localStorage.removeItem("collection");
    },
    addedToast: () => {
      toast.success("Add To Collection", {
        position: "top-center",
        autoClose: 1000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Zoom,
      });
    },
    removedToast: () => {
      toast.error("Remove from Collection", {
        position: "top-center",
        autoClose: 1000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Zoom,
      });
    },
  },
});

export const { addCollection, removeCollection, clearCollection, addedToast , removedToast} =
  collectionSlice.actions;
export default collectionSlice.reducer;
