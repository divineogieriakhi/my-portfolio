export const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        })
    }

    return (
        <footer className="relative overflow-hidden bg-[#0f1418] border-t border-white/10">

            {/* Glow */}
            <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[600px] h-[350px] rounded-full bg-[#20b2a6]/10 blur-[130px] pointer-events-none" />

            <div className="relative z-10 container mx-auto px-6">

                <div className="py-16 grid md:grid-cols-3 gap-12">

                    {/* Brand */}
                    <div>
                        <h2 className="text-3xl font-bold text-white">
                            Divine<span className="text-[#20b2a6]">.</span>
                        </h2>

                        <p className="mt-4 max-w-sm text-gray-400 leading-relaxed">
                            Software engineer passionate about creating
                            modern, interactive and meaningful digital
                            experiences.
                        </p>
                    </div>


                    {/* Navigation */}
                    <div>
                        <h3 className="text-white font-semibold mb-5">
                            Navigation
                        </h3>

                        <div className="flex flex-col gap-3">

                            <a
                                href="#home"
                                className="text-gray-400 hover:text-[#20b2a6] transition-colors"
                            >
                                Home
                            </a>

                            <a
                                href="#projects"
                                className="text-gray-400 hover:text-[#20b2a6] transition-colors"
                            >
                                Projects
                            </a>

                            <a
                                href="#experience"
                                className="text-gray-400 hover:text-[#20b2a6] transition-colors"
                            >
                                Experience
                            </a>

                            <a
                                href="#contact"
                                className="text-gray-400 hover:text-[#20b2a6] transition-colors"
                            >
                                Contact
                            </a>

                        </div>
                    </div>


                    {/* Socials */}
                    <div>

                        <h3 className="text-white font-semibold mb-5">
                            Connect With Me
                        </h3>

                        <div className="flex gap-4">

                            <a
                                href="https://github.com/divineogieriakhi"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-[#20b2a6] transition-colors"
                            >
                                GitHub
                            </a>

                            <a
                                href="https://www.instagram.com/just_divine47/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-[#20b2a6] transition-colors"
                            >
                                Instagram
                            </a>

                            <a
                                href="https://web.facebook.com/profile.php?id=100086023635641"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-[#20b2a6] transition-colors"
                            >
                                Facebook
                            </a>

                        </div>

                    </div>

                </div>


                {/* Divider */}
                <div className="border-t border-white/10" />


                {/* Bottom */}
                <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">

                    <p className="text-sm text-gray-500">
                        © {new Date().getFullYear()} Divine Ogieriakhi.
                        All rights reserved.
                    </p>

                    <button
                        type="button"
                        onClick={scrollToTop}
                        className="text-sm text-gray-400 hover:text-[#20b2a6] transition-colors"
                    >
                        ↑ Back to top
                    </button>

                </div>

            </div>

        </footer>
    )
}