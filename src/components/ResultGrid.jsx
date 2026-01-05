import { useDispatch, useSelector } from "react-redux"
import { fetchPhoto, fetchVideos } from "../api/mediaApi"
import ResultCard from "../components/ResultCard"
import { setQuery, setLoading, setError,setResults} from "../redux/features/searchSlice"
import { store } from "../redux/store"
import { useEffect } from "react"


const ResultGrid = () => {

    const dispatch = useDispatch()
    const {query, activeTab, results, loading, error} = useSelector((store)=>store.search)

    useEffect(() => {
        if(!query) return
        const getData = async () =>{
            dispatch(setLoading())
            let data = []
            try {
                if (activeTab == 'photos') {
            let response = await fetchPhoto(query);
            data = response.results.map((item)=>({
                id: item.id,
                title: item.alt_description,
                src: item.urls.full,
                thumbnail: item.urls.small,
                type: 'photo',
                url: item.links.html

            }))
        }
        if (activeTab == 'videos') {
            let response = await fetchVideos(query);
            data = response.videos.map((item)=>({
                id: item.id,
                title: item.user.name || 'video',
                src: item.video_files[0].link ,
                thumbnail: item.image,
                type: 'video',
                url: item.url

            }))
            
        }
        dispatch(setResults(data))
            } catch (err) {
                dispatch(setError(err.message))
            }
        
    }
    getData()

    }, [query, activeTab, dispatch])

    if(error) return <h1>Error</h1>
    if(loading) return <h1>Loading...</h1>
    
  return (
    <div className="flex justify-between w-full bg-gray-950 flex-wrap gap-5 overflow-auto px-10">
        {results.map((item, idx)=>{
            return <div key={idx}>
                <ResultCard item = {item}/>
            </div>
        })}

    </div>
  )
}

export default ResultGrid