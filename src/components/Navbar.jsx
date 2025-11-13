import React from 'react'


const Navbar = () => {
    return (
        <>

            <nav className="w-full py-2 px-40 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <a href="#" className="text-[40px] font-display font-semibold tracking-tight">
                        Cuberto
                    </a>
                </div>

                <div className="flex items-center gap-10 text-[22px] font-medium font-display">
                    <a href="#" className="hover:text-gray-500 transition">Services</a>
                    <a href="#" className="hover:text-gray-500 transition">Projects</a>
                    <a href="#" className="hover:text-gray-500 transition">Company</a>
                    <a href="#" className="hover:text-gray-500 transition">Blog</a>
                    <a href="#" className="hover:text-gray-500 transition">Contacts</a>
                </div>
            </nav>


        </>
    )
}

export default Navbar
