'use client';

import Link from 'next/link';
import React from 'react';
import Image from 'next/image'

const NabBar = () => {
    return (
        <div className='sticky top-0 z-50 '>
                  <div className="navbar bg-base-100 shadow-sm md:container mx-auto  rounded-b-4xl">
  <div className="flex-1">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li><Link href={"/"}>Home</Link></li>
        <li><Link href={"/components/about"}>About</Link></li>

        
      </ul>
    </div>
    {/* <a className=" text-xl font-bold ">PROFunk <br></br> Audio</a> */}
             <button className="  text-center items-center">
            <Image
                src="/logo2.png"
                width={80}
                height={80}
                alt="logo icon"
               
                />
    
          </button>
    {/* <h1 className=' ml-2.5'>Audio</h1> */}
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
        <li><Link href={"/"}>Home</Link></li>
       <li><Link href={"/components/about"}>About</Link></li>

     
    </ul>
  </div>
  <div className="">
    <a className="btn bg-[#1e1d1c] text-white">Contact</a>
  </div>
</div>
        </div>
    );
};

export default NabBar;