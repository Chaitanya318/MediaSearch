import React from "react";
import { useDispatch } from "react-redux";
import { addCollection, addedToast } from "../redux/features/collectionSlice";

const ResultCard = ({ item }) => {
  const dispatch = useDispatch();

  const addToCollection = (item) =>{
    dispatch(addCollection(item));
    dispatch(addedToast())

  }
  return (
    <div className="w-80 relative h-55 bg-amber-600 rounded-xl overflow-hidden">
      <a href={item.url} target="_blank" rel="noreferrer">
        {item.type === "photo" && (
          <img
            className="h-full w-full object-cover object-center"
            src={item.src}
            alt={item.title}
          />
        )}

        {item.type === "video" && (
          <video
            className="h-full w-full object-cover object-center"
            autoPlay
            loop
            muted
            src={item.src}
          />
        )}
      </a>

      <div className="flex justify-between gap-2 w-full px-6 bottom-0 absolute text-white h-[35%] p-4">
        <h1 className="w-[60%] text-sm capitalize font-semibold">
          {item.title}
        </h1>

        <button
          onClick={() => addToCollection(item)}
          className="w-[20%] bg-indigo-600 text-white rounded py-1 cursor-pointer font-medium"
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default ResultCard;
