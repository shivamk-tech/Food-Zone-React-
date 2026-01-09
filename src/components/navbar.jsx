import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = ({search, setsearch}) => {
    return (
        <div>
            <div
                className='flex-col pb-5 bg-black p-4.5 flex gap-5 items-center w-full lg:h-20 lg:items-center lg:justify-between lg:flex-row fixed top-0 z-100'>
                 
                <div className='flex'>
                    <img
                        src="https://cdna.artstation.com/p/assets/images/images/023/767/398/large/solohive-technology-jawx-hussain-square-11.jpg?1580280648"
                        alt="image"
                        height={50}
                        width={50}
                        className='object-fit bg-slate-900' />
                    <h1
                        className='text-white text-4xl'>F<span className='text-red-500'>oo</span>dy Z<span className='text-red-500'>o</span>ne
                    </h1>
                </div>
                <div>
                    <input 
                    className = "text-white border-2 p-2 rounded-2xl w-95" 
                    type="text" 
                    placeholder='Search food here' 
                    value={search}
                    onChange={(e)=>{setsearch(e.target.value)}}
                    />
                </div>
                <div className='flex w-full lg:w-auto justify-between lg:gap-1.5 lg:justify-start text-white'>
                    <div className='pl-4 pr-4 rounded-2xl pt-1 pb-1 bg-red-500'><Link className='text-lg font-medium' to='/'>All</Link></div>
                    <div className='pl-4 pr-4 rounded-2xl pt-1 pb-1 bg-red-500'><Link className='text-lg font-medium' to='/breakfast'>BreakFast</Link></div>
                    <div className='pl-4 pr-4 rounded-2xl pt-1 pb-1 bg-red-500'><Link className='text-lg font-medium' to='/lunch'>Lunch</Link></div>
                    <div className='pl-4 pr-4 rounded-2xl pt-1 pb-1 bg-red-500'><Link className='text-lg font-medium' to='/dinner'>Dinner</Link></div>
                </div>
            </div>
        </div>
    )
}

export default Navbar
