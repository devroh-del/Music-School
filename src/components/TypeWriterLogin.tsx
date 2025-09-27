"use client";
import { TypewriterEffectSmooth } from "@/components/ui/typewriter-effect";
import Link from "next/link";
import React from 'react'

export const TypeWriterLogin = () => {
  const words = [
    {
      text: "Learn",
    },
    {
      text: "Music.",
    },
    {
      text: "Create",
    },
    {
      text: "Magic",
    },
    {
      text: "with",
    },
    {
      text: "Music School.",
      className: "text-blue-500 dark:text-blue-500",
    },
  ];
  return (
    <div className="flex flex-col items-center justify-center h-[40rem]  ">
      <p className="text-neutral-600 dark:text-neutral-200 text-xs sm:text-base  ">
        "Start Your Musical Journey Today”
      </p>
      <TypewriterEffectSmooth words={words} />
      <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 space-x-0 md:space-x-4">
        <Link 
        className="w-40 h-10 rounded-xl bg-black border dark:border-white border-transparent text-white text-sm text-center p-2.5"
        href={'/signup'}>
        Sign Up
        </Link>
      </div>
    </div>
  );
}
