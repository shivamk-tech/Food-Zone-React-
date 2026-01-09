import React, { useContext } from 'react'
import Card from './Card'
import { FoodContextvar } from '../context/FoodContext.jsx'


const All = ({search}) => {
  const allfood = useContext(FoodContextvar);
            const allfoodmeal = allfood.filter(item =>
                item.name.toLowerCase().includes(search.toLowerCase())
              );
  return (
    <div>
      <div className="relative bg-[url('https://static.toiimg.com/thumb/msid-101282760,width-1280,height-720,resizemode-4/101282760.jpg')] min-h-screen w-full bg-cover">
      <div className='h-full w-full bg-black opacity-60 absolute '></div>
        <div className='pt-64 relative z-10 p-4 flex flex-wrap gap-5 items-center justify-center lg:pt-24'>
          <div className='w-full'><h1 className='text-white text-4xl font-bold text-center'>All</h1></div>
          {allfoodmeal.map((item,index)=>(<Card key={index} search = {search} item1={item.image} item2 = {item.name} />))}
          
        </div>
    </div>
    </div>
  )
}

export default All
