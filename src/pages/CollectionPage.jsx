import { useDispatch, useSelector } from "react-redux";
import CollectionCard from "../components/CollectionCard";
import { clearCollection } from "../redux/features/collectionSlice";

const CollectionPage = () => {
  const collection = useSelector((state) => state.collection.items);
  const dispatch = useDispatch(); 

  const clearAllCollection = () =>{
    dispatch(clearCollection());
  }

  return (
    <div className="overflow-auto px-10 py-6">
      {collection.length>0 ?  <div className="flex justify-between mb-6">
        <h2 className="text-xl font-medium">Your Collection</h2>
        <button onClick={()=> clearAllCollection()} className="bg-red-600 rounded-2xl py-2 px-3 active:scale-95 transition cursor-pointer">Clear Collection</button>

      </div>: "Collection  is Empty"}
      <div className="flex justify-start w-full bg-gray-950 flex-wrap gap-5 overflow-auto px-10 py-6">
      {collection.map((item, idx) => (
        <div key={idx}>
          <CollectionCard item={item}/>
        </div>
      ))}
    </div>
    </div>
  );
};

export default CollectionPage;
