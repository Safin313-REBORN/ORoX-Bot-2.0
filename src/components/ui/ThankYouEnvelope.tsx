/*
From Uiverse.io by SmookyDev - https://uiverse.io/SmookyDev/nasty-zebra-5
MIT License, Copyright (c) SmookyDev (SMOOKY DEV)
*/

"use client";

export interface ThankYouEnvelopeProps {
  customerName?: string;
}

export function ThankYouEnvelope({ customerName }: ThankYouEnvelopeProps) {
  return (
    <div className="flex justify-center pt-16 pb-2">
      <div className="relative bg-black w-[300px] sm:w-[350px] group transition-all duration-700 aspect-video flex items-center justify-center">
        <div className="transition-all flex flex-col items-center py-5 justify-start duration-300 group-hover:duration-1000 bg-white w-full h-full absolute group-hover:-translate-y-16">
          <p className="text-xl sm:text-2xl font-semibold text-gray-600 font-serif">
            Thank You{customerName ? `, ${customerName.split(" ")[0]}` : ""}
          </p>
          <p className="px-8 text-[10px] sm:text-[12px] text-gray-700 text-center">
            Thank you for ordering your ORoX desk companion!
          </p>
          <p className="font-serif text-[10px] sm:text-[12px] text-gray-700 text-center mt-1">
            Wishing you a wonderful time with your new buddy.
          </p>
          <p className="font-sans text-[10px] text-gray-700 pt-4 font-semibold">
            ORoX ROBOTICS
          </p>
        </div>

        <button
          type="button"
          aria-label="Open thank you letter"
          className="bg-rose-500 text-red-900 w-10 aspect-square rounded-full z-40 text-[9px] flex items-center justify-center font-semibold [clip-path:polygon(50%_0%,_80%_10%,_100%_35%,_100%_70%,_80%_90%,_50%_100%,_20%_90%,_0%_70%,_0%_35%,_20%_10%)] group-hover:opacity-0 transition-all duration-1000 group-hover:scale-0 group-hover:rotate-180 border-4 border-rose-900 cursor-pointer"
        >
          OROX
        </button>

        <div className="transition-all duration-1000 group-hover:duration-100 bg-neutral-800 absolute group-hover:[clip-path:polygon(50%_0%,_100%_0,_0_0)] w-full h-full [clip-path:polygon(50%_50%,_100%_0,_0_0)]" />
        <div className="transition-all duration-700 absolute w-full h-full bg-neutral-900 [clip-path:polygon(50%_50%,_0_0,_0_100%)]" />
        <div className="transition-all duration-700 absolute w-full h-full bg-neutral-800 [clip-path:polygon(50%_50%,_100%_0,_100%_100%)]" />
        <div className="transition-all duration-700 absolute w-full h-full bg-neutral-900 [clip-path:polygon(50%_50%,_100%_100%,_0_100%)]" />
      </div>
    </div>
  );
}
