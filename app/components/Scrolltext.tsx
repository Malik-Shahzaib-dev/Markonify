import React from 'react'

function Scrolltext() {
  return (
   <div className="relative overflow-hidden w-full py-4 bg-gradient-to-r from-transparent via-white/10 to-transparent mt-8">
      <div className="flex animate-scroll whitespace-nowrap">
        {[...Array(3)].map((_, i) => (
          <span 
            key={i} 
            className="mx-8 text-2xl font-bold text-[var(--markoni)]"
          >
            <h1 className="text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[var(--markoni)]to-[var(--markoni)] 
             [text-stroke:2px_#0ea5e9] [-webkit-text-stroke:2px_#0ea5e9] 
             drop-shadow-[0_0_2px_#0ea5e9]">
     Our reputed world wide partners
  </h1>
          </span>
        ))}
      </div>
    </div>
  )
}

export default Scrolltext