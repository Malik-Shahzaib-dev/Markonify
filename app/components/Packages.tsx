"use client"
   
 
import { HoverEffect } from "./ui/card-hover-effect";
import React from 'react'
import plansData from '@/data/data.json';
import { PlansData } from '@/types/navigation';
function Packages() {
    const { plans } = plansData as PlansData;
  return (
    <div className="max-w-5xl min-h-screen mx-auto px-8 mt-8">
      <h1 className="text-3xl text-white ">Get A Free Quote</h1>
      
      <HoverEffect items={plans} />
    </div>
  )
}

export default Packages
