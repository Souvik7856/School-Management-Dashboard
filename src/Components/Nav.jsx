// import React from 'react'

const Nav = () => {
  return (
    <nav className='bg-emerald-600 text-white px-8 py-4 flex justify-between items-center'>
        <h2 className='text-xl font-bold'>Student Management</h2>
        <ul className='flex gap-8'>
            <li className='cursor-pointer hover:text-gray-200'>Home</li>
            <li className='cursor-pointer hover:text-gray-200'>About</li>
            <li className='cursor-pointer hover:text-gray-200'>Contact</li>
        </ul>

    </nav>
  )
}

export default Nav
