import React, { useState } from 'react'


const Navbar = ({ page, collapse }) => {

  const [open, setOpen] = useState(false)

  const activePage = "border rounded px-3 py-1"
  return (
    <nav className={`fixed z-999 top-0 left-0 w-full p-4 ${collapse ? 'md:px-12 md:pt-3' : 'md:p-12'} bg-[rgba(0_0_0_.2)] backdrop-blur-2xl flex items-center justify-between duration-300`}>
        <a href="#home">
          <h1 className='font-bold text-neutral-300 text-2xl'>Galih<span className='text-red-700'>uy</span></h1>
        </a>
        <ul
         className={`flex items-center gap-x-6 font-medium text-neutral-300 text-xl
                        max-lg:duration-300 max-lg:flex-col max-lg:fixed max-lg:min-w-42 ${open ? 'max-lg:right-4' : 'max-lg:-right-full'} max-lg:bg-black/50 max-lg:backdrop-blur-2xl max-lg:top-22 max-lg:border-2 max-lg:py-4 max-lg:px-6 max-lg:gap-y-6 max-lg:rounded-lg max-lg:shadow max-lg:items-start`}>
            <li className={`${page == "home" ? activePage : ""}`}><a href="#home">Home</a></li>
            <li className={`${page == "about" ? activePage : ""}`}><a href="#about_me">About me</a></li>
            <li className={`${page == "project" ? activePage : ""}`}><a href="#project">Project</a></li>
        </ul>
        
        <div className="icon lg:opacity-0">
            <i className="fa fa-bars text-neutral-300" onClick={() => {setOpen(!open)}}></i>
        </div>
    </nav>
  )
}

export default Navbar