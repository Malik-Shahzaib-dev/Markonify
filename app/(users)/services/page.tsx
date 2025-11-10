"use client";
import Link from "next/link";
import { useState } from "react";
import { Vortex } from "@/app/components/ui/vortex";
import Packages from "@/app/components/Packages";
// Define service interface

import servicesData from "../../../lib/data";
// Mock data for services

export default function ServicesSection() {
  const [hoveredService, setHoveredService] = useState<number | null>(null);

  return (
    <>
      <section className="relative bg-white dark:bg-slate-900 text-white py-20 px-6 overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-5 left-15 w-16 h-16 bg-black rounded-full opacity-80"></div>
        <div className="absolute bottom-10 left-20 w-48 h-48 bg-black rounded-full opacity-80"></div>

        {/* Header section */}
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-sm font-medium text-gray-400 mb-2">
              What Can We Do
            </h2>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Services we can help you with
            </h1>
          </div>

          {/* Services grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service) => (
              <Link
                href={`/services/${service.id}`}
                key={service.id}
                className="block"
              >
                <div
                  className={`relative group cursor-pointer transition-all duration-300 ${
                    hoveredService === service.id ? "scale-105" : ""
                  }`}
                  onMouseEnter={() => setHoveredService(service.id)}
                  onMouseLeave={() => setHoveredService(null)}
                >
                  {/* Card container */}
                  <div className="bg-slate-800 rounded-xl p-6 h-full flex flex-col justify-between shadow-lg hover:shadow-xl transition-shadow duration-300">
                    {/* Icon section */}
                    <div className="mb-4">
                      <img
                        src={service.icon}
                        alt={service.title}
                        className="w-full h-32 object-cover rounded-lg"
                      />
                    </div>

                    {/* Content section */}
                    <div>
                      <h3 className="text-xl font-semibold mb-2">
                        {service.title}
                      </h3>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    {/* Decorative dot */}
                    <div className="absolute top-6 left-6 w-3 h-3 bg-blue-400 rounded-full"></div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Packages />

      <div className=" mx-auto   h-[20rem] overflow-hidden w-full mt-10 mb-10">
        <Vortex
          backgroundColor="black"
          className="flex items-center flex-col justify-center px-2 md:px-10 py-2 w-full h-full"
        >
          <h2 className="text-4xl text-white font-sans font-bold">
            Let’s disscuse make
          </h2>
          <h2 className="text-4xl text-white font-sans font-bold">
            something cool together
          </h2>
          <h2 className="relative inline-block group text-white hover:text-cyan-500 mt-5 text-bold">
            Apply for meeting
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-500 transition-all duration-500 ease-in-out group-hover:w-full"></span>
          </h2>
        </Vortex>
      </div>
    </>
  );
}
