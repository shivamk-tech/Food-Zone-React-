const Card = ({item1,item2}) => {
  
  return (
    <div className='h-43.75 w-85 bg-white/10 backdrop-blur-md border border-white/20 shadow-lg text-white rounded-2xl flex flex-col'>
      <div className='flex gap-4 p-3'>
        <div className='rounded-full overflow-hidden h-30 w-30'>
          <img className='object-fit
          ' src={item1} alt="" />
        </div>
        <div className=' flex flex-col h-30 w-45'>
          <h1 className='font-bold line-tight text-white'>{item2}</h1>
          <div className='text-sm font-thin text-white/70'>Lorem ipsum dolor, sit amet gihye sectetur adipisicing elit.</div>
        </div>
      </div>
      <div className=' absolute bottom-2 right-3'>
        <button className='bg-slate-800 p-2 rounded-xl cursor-pointer active:scale-100 hover:bg-slate-700'>$10.99</button>
      </div>
    </div>
  )
}

export default Card
