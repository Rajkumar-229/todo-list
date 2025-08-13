import React from 'react'

const Navbar = () => {
    return (
        <nav className='bg-pink-200 p-5 flex min-w-[80%] justify-between' >
            <span><h1 className='font-bold text-2xl'>Todo list </h1></span>
            <ul className='flex gap-5 font-semibold text-xl '>
                <li className='hover:text-[21px] '>Home</li>
                <li className='hover:text-[21px] '>Your Todo</li>
            </ul>
        </nav>
    )
}

export default Navbar
