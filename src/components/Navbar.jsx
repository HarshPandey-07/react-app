// import React from 'react'
import { NavLink } from "react-router-dom"

const Navbar = () => {
  return (
    <div className="bg-[#D0BCD5] text-black min-h-16 flex flex-wrap justify-between align-middle">
        <NavLink className={(e)=>{return e.isActive ? "text-4xl p-2 pb-3 pl-4 font-semibold hover:text-rose-400 transition-all duration-800" : "text-4xl p-2 pb-3 pl-4 font-semibold hover:text-rose-400 transition-all duration-800"}} to="/">{'"<@Blogs/>"'}</NavLink>
        <div className="text-2xl font-semibold p-3 pr-10 flex gap-8">
            <NavLink className={(e)=>{return e.isActive ? "active" : "hover:text-rose-400 transition-all duration-800"}} to="/">Home</NavLink>
            <NavLink className={(e)=>{return e.isActive ? "active" : "hover:text-rose-400 transition-all duration-800"}} to="/Blogs">Blogs</NavLink>
            <NavLink className={(e)=>{return e.isActive ? "active" : "hover:text-rose-400 transition-all duration-800"}} to="/About">About</NavLink>
        </div>
    </div>
  )
}

export default Navbar