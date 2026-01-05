import { useDispatch } from "react-redux"
import { removeCollection, removedToast } from "../redux/features/collectionSlice";


const CollectionCard = ({ item }) => {
    const dispatch = useDispatch();

    const removeFromCollection = (id) =>{
        dispatch(removeCollection(id))
        dispatch(removedToast())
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

        <button onClick={()=> removeFromCollection(item.id)} className="w-[25%] bg-gray-500 text-white rounded py-0.5 cursor-pointer font-medium ">
          Remove
        </button>
      </div>
    </div>
  )
}

export default CollectionCard