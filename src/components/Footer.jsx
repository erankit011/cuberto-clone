import React from 'react'

const Footer = () => {
    return (
        <div>
            <footer className="w-full bg-black text-white py-16 px-20 font-display">
                {/* Top Section */}
                <div className="flex flex-col md:flex-row items-start justify-between gap-12 md:gap-20">

                    {/* Left Info Section */}
                    <div className="flex flex-col md:flex-row gap-10">
                        {/* Email */}
                        <div className="flex flex-col items-start">
                            <button className="border border-white rounded-full px-8 py-3 text-lg hover:bg-white hover:text-black transition-all duration-300 cursor-pointer">
                                <a href="mailto:kumarankit@gmail.com?subject=Message%20from%20your%20site">kumarankit@gmail.com</a>
                            </button>
                            <p className="mt-10 text-gray-400 font-medium text-sm capitalize">
                                Main Office
                            </p>
                            <p className="text-white font-semibold text-sm leading-tight mt-5">
                                <a href="https://www.google.com/maps/place/Bhopal,+Madhya+Pradesh/@23.1996391,77.2407353,11z/data=!3m1!4b1!4m6!3m5!1s0x397c428f8fd68fbd:0x2155716d572d4f8!8m2!3d23.2599333!4d77.412615!16zL20vMGN3NTE?entry=ttu&g_ep=EgoyMDI1MDUyNi4wIKXMDSoASAFQAw%3D%3D" target="_blank">Bhopal, <br />Madhya Pradeshbr <br />462022 </a>
                            </p>
                        </div>

                        {/* Phone */}
                        <div className="flex flex-col items-start">
                            <button className="border border-white rounded-full px-8 py-3 text-lg hover:bg-white hover:text-black transition-all duration-300 cursor-pointer">
                                <a href="tel:+917870595121">+91 78705 95121</a>
                            </button>
                            <p className="mt-10 text-gray-400 font-medium text-sm capitalize">
                                Office Name
                            </p>
                            <p className="text-white mt-5 font-semibold text-sm leading-tight">
                                Cuberto LLC
                            </p>
                        </div>
                    </div>

                    {/* Right Links */}
                    <div className="flex flex-col text-right space-y-6 text-xl font-normal">
                        <a href="#" className="hover:text-gray-400 transition">Services</a>
                        <a href="#" className="hover:text-gray-400 transition">Projects</a>
                        <a href="#" className="hover:text-gray-400 transition">Company</a>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="mt-20 flex flex-col md:flex-row items-center justify-between text-gray-400 text-sm gap-6">
                    <div className="flex gap-4 items-center">
                        <a href="#" className="text-blue-400 hover:underline">Privacy Policy</a>
                        <span>2025, Cuberto</span>
                    </div>

                    {/* Social Icons */}
                    <div className="flex gap-6">
                        <a href="#" className="w-10 h-10 flex items-center justify-center bg-[#1a1a1a] rounded-full hover:bg-white hover:text-black transition">
                            <i className="fab fa-instagram text-lg"></i>
                        </a>
                        <a href="#" className="w-10 h-10 flex items-center justify-center bg-[#1a1a1a] rounded-full hover:bg-white hover:text-black transition">
                            <i className="fab fa-youtube text-lg"></i>
                        </a>
                        <a href="#" className="w-10 h-10 flex items-center justify-center bg-[#1a1a1a] rounded-full hover:bg-white hover:text-black transition">
                            <i className="fab fa-github text-lg"></i>
                        </a>
                        <a href="#" className="w-10 h-10 flex items-center justify-center bg-[#1a1a1a] rounded-full hover:bg-white hover:text-black transition">
                            
                        </a>
                    </div>
                </div>
            </footer>

        </div>
    )
}

export default Footer
