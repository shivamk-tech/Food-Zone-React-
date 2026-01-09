import React, { useContext, useState } from 'react'
import Navbar from './components/navbar'
import All from './components/All'
import BreakFast from './components/BreakFast'
import Lunch from './components/Lunch'
import Dinner from './components/Dinner'
import { Route, Routes } from 'react-router-dom'
import FoodContext from './context/FoodContext'
import { FoodContextvar } from './context/FoodContext.jsx'

const App = () => {

    const [search, setsearch] = useState('');
    console.log(search);
    const DataSearch = useContext(FoodContextvar);
    console.log(typeof(DataSearch))
    const searchall = DataSearch
    .filter(item =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );

    // return (
    //   <>
    //   {DataSearch.map(item => (
    //     <Card key={item.id} item={item} />
    //   ))}
    //   </>
    // )

  return (
    <div className='min-h-screen w-full flex flex-col'>
      <Navbar search={search} setsearch={setsearch}/>
      <Routes>
        <Route path="/" element={<All search = {search}/>} />
        <Route path="/breakfast" element={<BreakFast search = {search} />} />
        <Route path="/lunch" element={<Lunch search = {search} />} />
        <Route path="/dinner" element={<Dinner search = {search} />} />
      </Routes>
    </div>
  )
}

export default App
