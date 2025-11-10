"use client";
import Image from 'next/image';
import { Tabs } from "./ui/tabs";
import React from 'react'
import social from '../.././public/social.webp'
 
 


function Services() {
    const tabs = [
    {
      title: "Social Media Marketing",
      value: "product",
      content: (
        <div className="w-full h-full overflow-hidden relative rounded-2xl p-5 font-bold text-white bg-[var(--markoni)]">
  <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 w-full h-full">
    {/* Image / DummyContent */}
    <div className="w-full md:w-[32%] flex-shrink-0">
     <Image className="hidden md:block object-cover h-[100%] md:h-[92%] absolute float-left w-[32%] rounded-xl mx-auto "  src={social} alt="social"/>
    </div>

    {/* Text Content */}
    <div className="flex flex-col justify-center w-full md:w-[66%]">
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
        Social Media Marketing
      </h2>
      <p className="text-gray-200 text-sm md:text-base  ">
        Branding is more than a logo — it's the story, voice, and vision behind your business. At Markonify, we create bold logos, clear messages, and strong identities that help your business stand out, connect, and grow.
      </p>
    </div>
  </div>
</div>
       
      ),
    },
    {
      title: "SEO",
      value: "services",
      content: (
        <div className="w-full h-full overflow-hidden relative rounded-2xl p-5 font-bold text-white bg-[var(--markoni)]">
  <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 w-full h-full">
    {/* Image / DummyContent */}
    <div className="w-full md:w-[32%] flex-shrink-0">
     <Image className="hidden md:block object-cover h-[100%] md:h-[92%] absolute float-left w-[32%] rounded-xl mx-auto "  src={social} alt="social"/>
    </div>

    {/* Text Content */}
    <div className="flex flex-col justify-center w-full md:w-[66%]">
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
        SEO
      </h2>
      <p className="text-gray-200 text-sm md:text-base  ">
        At Markonify, our SEO strategies focus on visibility, relevance, and conversions. From keyword research to technical optimization, we help your brand rank higher, attract quality traffic, and turn visitors into loyal customers..
      </p>
    </div>
  </div>
</div>
      ),
    },
    {
      title: " Web Development",
      value: "playground",
      content: (
       <div className="w-full h-full overflow-hidden relative rounded-2xl p-5 font-bold text-white bg-[var(--markoni)]">
  <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 w-full h-full">
    {/* Image / DummyContent */}
    <div className="w-full md:w-[32%] flex-shrink-0">
     <Image className="hidden md:block object-cover h-[100%] md:h-[92%] absolute float-left w-[32%] rounded-xl mx-auto "  src={social} alt="social"/>
    </div>

    {/* Text Content */}
    <div className="flex flex-col justify-center w-full md:w-[66%]">
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
        Web Development Service
      </h2>
      <p className="text-gray-200 text-sm md:text-base  ">
       Branding is your first impression and we make sure it lasts. At Markonify, we design cohesive brand identities that speak your story, inspire trust, and create meaningful connections with your audience across every touchpoint.
       </p>
    </div>
  </div>
</div>
      ),
    },
    {
      title: "Branding",
      value: "content",
      content: (
        <div className="w-full h-full overflow-hidden relative rounded-2xl p-5 font-bold text-white bg-[var(--markoni)]">
  <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 w-full h-full">
    {/* Image / DummyContent */}
    <div className="w-full md:w-[32%] flex-shrink-0">
     <Image className="hidden md:block object-cover h-[100%] md:h-[92%] absolute float-left w-[32%] rounded-xl mx-auto "  src={social} alt="social"/>
    </div>

    {/* Text Content */}
    <div className="flex flex-col justify-center w-full md:w-[66%]">
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
        Branding
      </h2>
      <p className="text-gray-200 text-sm md:text-base  ">
        At Markonify, we craft videos that command attention and deliver your message with impact. From raw clips to polished visuals, we turn content into cinematic stories that build engagement, boost reach, and drive action.
      </p>
    </div>
  </div>
</div>
      ),
    },
    {
      title: " Video Editing",
      value: "random",
      content: (
       <div className="w-full h-full overflow-hidden relative rounded-2xl p-5 font-bold text-white bg-[var(--markoni)]">
  <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 w-full h-full">
    {/* Image / DummyContent */}
    <div className="w-full md:w-[32%] flex-shrink-0">
     <Image className="hidden md:block object-cover h-[100%] md:h-[92%] absolute float-left w-[32%] rounded-xl mx-auto "  src={social} alt="social"/>
    </div>

    {/* Text Content */}
    <div className="flex flex-col justify-center w-full md:w-[66%]">
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
       Video Editing
      </h2>
      <p className="text-gray-200 text-sm md:text-base  ">
        Event Planning That Feels Effortless
From concept to curtain call, Markonify creates events that wow. Whether it’s a corporate meet, private party, or launch event, we handle every detail so you can enjoy the spotlight stress-free and unforgettable.
</p>
    </div>
  </div>
</div>
      ),
    },
  ];
    
  return (
    <>
    
     <div className="h-[20rem] md:h-[40rem] [perspective:1000px] relative flex flex-col max-w-5xl mx-auto w-full  items-start justify-start my-40 ">
       <div className="">
         <p className="text-2xl text-black text-start">Services</p>
    <h1 className="text-4xl text- text-center">Our Core Services </h1>
       </div>
      <Tabs tabs={tabs} />
    </div>
    </>
    
  )
}

export default Services