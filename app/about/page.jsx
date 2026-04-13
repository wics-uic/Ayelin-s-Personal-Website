import React from "react";
import Link from "next/link";

export default function About() {
  return (
    <div className="min-h-screen bg-[#ece3d8] px-6 pb-8 pt-4">
      <div className="relative mx-auto max-w-[1550px] overflow-hidden rounded-[40px]">
        
        <nav className="mx-auto flex h-[105px] w-full items-center justify-end rounded-[60px] bg-[#cbbba8] px-10 md:px-16">
          <div className="flex items-center gap-8 md:gap-12">
            <Link href="/" className="text-xl font-medium text-white">
              Home
            </Link>

            <Link href="/about" className="text-xl font-medium text-white">
              About
            </Link>

            <Link href="/contact" className="text-xl font-medium text-white">
              Contact
            </Link>

            <Link href="/projects" className="text-xl font-medium text-white">
              Projects
            </Link>
          </div>
        </nav>

        <div className="flex mt-24 px-20 min-w-[1200px] items-start">
          <div className="w-1/2 flex items-start">
            <h1
              className="text-black text-[120px] whitespace-nowrap flex-shrink-0"
              style={{ fontFamily: "Snell Roundhand, Apple Chancery, cursive" }}
            >
              About Me
            </h1>

            <img
              src="/uic logo.png"
              alt="UIC Logo"
              className="w-180 mt-40 -ml-145"
            />
          </div>

          <div className="w-[3px] h-[500px] bg-black mx-10 mt-0"></div>

          <div className="w-1/2 max-w-xl text-lg leading-10 text-left">
            <p>
              I am a Computer Science student at the University of Illinois
              Chicago, graduating in May 2028. I like learning by building
              projects and working through real technical problems. I have
              experience with Python, C++, C, and Go, and I regularly use Git
              and Linux in my coursework and projects.
            </p>

            <p className="mt-8">
              I worked as an Operating Systems intern on the Ethos OS, improving
              scheduling, building client-server programs with RPC, and debugging
              concurrency issues. I am also part of a startup QA team testing front-end
              and back-end features to improve product stability.
            </p>

            <p className="mt-8">
              I am interested in pursuing software engineering and data
              science, with a focus on building efficient applications and
              using data to solve real-world problems.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}