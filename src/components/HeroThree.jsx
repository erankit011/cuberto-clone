const HeroThree = () => {
    return (
        <div className="w-full bg-black">
            <div className="bg-black text-white min-h-screen flex flex-col items-center justify-center px-6 py-20">
                {/* Heading */}
                <h2 className="text-5xl text-left md:text-7xl font-semi capitalize mb-16">
                    Benefits of working with us
                </h2>

                {/* Divider */}
                <div className="w-full max-w-6xl border-t border-gray-700 mb-12"></div>

                {/* Content Row */}
                <div className="w-full max-w-6xl grid md:grid-cols-3 items-start gap-8 mb-10">
                    {/* Icon */}
                    <div className="flex justify-center md:justify-start">
                        <div className="w-16 h-16 flex items-center justify-center border border-white rounded-lg">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-8 h-8 text-white"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3l14 9-14 9V3z" />
                            </svg>
                        </div>
                    </div>

                    {/* Subtitle */}
                    <div className="text-sm uppercase tracking-widest text-gray-400 text-center md:text-left">
                        Time zones ain't no thing
                    </div>

                    {/* Description */}
                    <div className="text-lg leading-relaxed text-gray-200 text-center md:text-left">
                        Wherever you are in the world, you'll feel like we're right around the corner. With 12 years of
                        experience, our business processes are seamless and time differences don't matter.
                    </div>
                </div>

                {/* Divider */}
                <div className="w-full max-w-6xl border-t border-gray-700 mb-12"></div>

                {/* Content Row */}
                <div className="w-full max-w-6xl grid md:grid-cols-3 items-start gap-8">
                    {/* Icon */}
                    <div className="flex justify-center md:justify-start">
                        <div className="w-16 h-16 flex items-center justify-center border border-white rounded-lg">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-8 h-8 text-white"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3l14 9-14 9V3z" />
                            </svg>
                        </div>
                    </div>

                    {/* Subtitle */}
                    <div className="text-sm uppercase tracking-widest text-gray-400 text-center md:text-left">
                        Time zones ain't no thing
                    </div>

                    {/* Description */}
                    <div className="text-lg leading-relaxed text-gray-200 text-center md:text-left">
                        Wherever you are in the world, you'll feel like we're right around the corner. With 12 years of
                        experience, our business processes are seamless and time differences don't matter.
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HeroThree
