import React from "react";
import { testimonialsData } from "../assets/assets";

export function Testimonials() {
  return (
    <section
      className=" container mx-auto py-4 pt-20 px-6 md:px-20 lg:px-32 my-20 w-full overflow-hidden"
      id="Testimonials"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-semibold text-black">
            What Our Clients Say
          </h2>
          <p className="mt-3 text-gray-400">
            Trusted by professionals and home buyers worldwide
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {testimonialsData.map((item, index) => (
            <div
              key={index}
              className="rounded-2xl  p-6 shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex flex-col items-center gap-4">
                <div className="flex flex-col items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 rounded-full object-cover"
                  />
                  <div className="text-center">
                    <p className=" font-medium ">{item.name}</p>
                    <p className="text-xs text-gray-500">{item.title}</p>
                  </div>
                </div>
                <p className="mb-6 text-sm leading-relaxed text-center text-gray-400">
                  “{item.text}”
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
