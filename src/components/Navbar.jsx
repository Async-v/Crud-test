import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
    return (
        <div className='w-screen p-10 font-semibold flex justify-center align-middle gap-10 bg-amber-200'>
            <NavLink to='/'>Home</NavLink>
            <NavLink to='/update-post'>update</NavLink>
            <NavLink className='px-5 py-2 bg-amber-400 rounded-2xl' to='/create-post'>Create Post</NavLink>
        </div>
    )
}

export default Navbar