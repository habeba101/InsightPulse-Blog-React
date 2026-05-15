import React from "react";

export default function InsightPulse() {
  return (
    <div className='flex flex-col-reverse lg:flex-row items-center justify-between gap-6 px-6 lg:px-16 py-12'>
      <div className='flex flex-col items-center lg:items-start text-center lg:text-left w-full lg:w-1/2'>
        <div className='badge badge-soft badge-info text-sm p-4 rounded mb-4'>
          Intellectual Network
        </div>
        <h1 className='text-3xl sm:text-5xl lg:text-6xl font-bold my-2 leading-tight'>
          Join the Global Discourse
        </h1>
        <p className='text-base sm:text-xl lg:text-2xl my-3 max-w-prose'>
          Share deep insights and engage in meaningful conversations with a
          global community of thinkers, scholars, and innovators. InsightPulse
          is where the world's most thoughtful minds meet.
        </p>
      </div>

      <div className='w-full lg:w-1/2 flex justify-center'>
        <img
          src='/home.png'
          alt='InsightPulse Hero'
          className='w-4/5 sm:w-2/3 lg:w-full max-w-lg object-contain'
        />
      </div>
    </div>
  );
}
