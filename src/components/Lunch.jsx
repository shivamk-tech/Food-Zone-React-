import React from 'react'
import Card from './Card'
import { useContext } from 'react'
import { FoodContextvar } from '../context/FoodContext.jsx'


const Lunch = ({search}) => {
      const food3 = useContext(FoodContextvar);
        const Lunchmeal = food3
          .filter(item => item.Category === "lunch")
          .filter(item =>
            item.name.toLowerCase().includes(search.toLowerCase())
          );
          console.log(Lunchmeal);
      
    return (
        <div>
            <div>
                <div className="relative bg-[url('https://static.toiimg.com/thumb/msid-101282760,width-1280,height-720,resizemode-4/101282760.jpg')] min-h-screen w-full bg-cover">
                    <div className='h-full w-full bg-black opacity-60 absolute '></div>
                    <div className='pt-55 relative z-10 p-4 flex flex-wrap gap-5 overflow-scroll items-center justify-center lg:pt-25'>
                        <div className='w-full'><h1 className='text-white text-4xl font-bold text-center'>Lunch</h1></div>
                        {Lunchmeal.map((item,index)=>(<Card key = {index} search={search} item1={item.image} item2 = {item.name} />))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Lunch
