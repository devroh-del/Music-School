'use client'

import React, {FormEvent, useState} from "react";
import { BackgroundBeams } from "@/components/ui/background-beams";

function musicSchoolContactUs(){
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    var handleSubmit = (event : FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        console.log('Submitted:', {email, message});
    }

  return (
    <div className="relative bg-gray-100 dark:bg-gray-900 pt-20">
      <div className="h-auto text-center md:h-[40rem] w-full flex flex-col items-center justify-center overflow-hidden mx-auto py-9 md:py-0 z-10">
        <h1 className="text-2xl md:text-8xl font-bold mt-15 md:m-0 mb-1 md:mb-5 text-white">Contact Us</h1>
        <p className="mt-5 font-normal text-xs md:text-base text-gray-500 mx-auto max-w-xl">We're here to help with any questions about our courses, programs, or events. Reach out and let us know how we can assist you in your musical journey.</p>
     
      <form onSubmit={handleSubmit} className="space-y-4 mt-4">
        <input 
        type="email"
        value={email}
        placeholder="Email Address"
        onChange={(e)=> setEmail(e.target.value)} 
        className="rounded-lg border border-neutral-800 focus:ring-2 focus:ring-teal-500 w-full p-4 bg-neutral-950 placeholder:text-neutral-700 mb-1" 
        required/>
        <textarea
        value={message}
        placeholder="Your message"
        onChange={(e) => setMessage(e.target.value)}
        className="rounded-lg border border-neutral-800 focus:ring-2 focus:ring-teal-500 w-full p-4 bg-neutral-950 placeholder:text-neutral-700"
        rows={5}
        required
        ></textarea>
        <button
        type="submit"
        className="px-6 py-2 rounded-lg bg-teal-500 text-white font-medium hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
        >
            Send Message
        </button>
      </form>
      <BackgroundBeams className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none"/> </div>
    </div>
  )
}

export default musicSchoolContactUs
