import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setQuery } from '../redux/features/searchSlice'

const SearchBar = () => {
    const [text, settext] = useState('')

    const dispatch = useDispatch()

    const submitHandler = (e) =>{
        e.preventDefault();

        dispatch(setQuery(text))

        settext('')
        
        

    }
  return (
    <div>
        <form onSubmit={(e)=>{
            submitHandler(e)
        }} className='flex p-10 gap-2 bg-[rgb(12,43,78)]'>
            <input required value={text} onChange={(e)=>{settext(e.target.value)}} className='border-2 py-2 w-full px-4 rounded outline-none' type="text" placeholder='Search anything...' />
            <button className='border-2 active:scale-95 py-2 px-4 rounded outline-none cursor-pointer'>Search</button>
        </form>
    </div>
  )
}

export default SearchBar