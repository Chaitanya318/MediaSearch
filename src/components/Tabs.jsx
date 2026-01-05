import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTab } from '../redux/features/searchSlice'

const Tabs = () => {
    const tabs = ['photos', 'videos']

    const dispatch = useDispatch()

    const activeTab = useSelector((state)=>state.search.activeTab)
    
    
    
    
  return (
    <div className='flex gap-10 p-10'>
        {tabs.map((elem, idx)=>{
            return (<button className= {`${(activeTab==elem?'bg-emerald-600':'bg-gray-600')} transition px-5 py-2 rounded uppercase cursor-pointer`} key={idx} 
            onClick={()=>{
                dispatch(setActiveTab(elem))
            }}>
                {elem}
                </button>)

        })}
    </div>
  )
}

export default Tabs