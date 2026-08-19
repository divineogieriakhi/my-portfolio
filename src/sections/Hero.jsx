"use client"

import { ArrowRight } from "lucide-react"

const skills = [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "GraphQL",
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "Docker",
    "AWS",
    "Vercel",
    "Tailwind CSS",
    "Prisma",
    "Jest",
    "Cypress",
    "Figma",
    "Git",
    "Github Actions",
]

export const Hero = () => {
    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center overflow-hidden bg-[#0f1418]"
        >

            {/* Background */}
            <div className="absolute inset-0">
                <img
                    src="/hero-bg.jpg"
                    alt="Hero background"
                    className="w-full h-full object-cover opacity-40"
                />

                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0f1418]/80 to-[#0f1418]" />
            </div>


            {/* Animated green dots */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">

                {Array.from({ length: 35 }).map((_, i) => (
                    <div
                        key={i}
                        className="absolute rounded-full bg-[#20b2a6]"
                        style={{
                            width: `${3 + (i % 3)}px`,
                            height: `${3 + (i % 3)}px`,
                            top: `${(i * 37) % 100}%`,
                            left: `${(i * 61) % 100}%`,
                            opacity: 0.25 + (i % 5) * 0.1,
                            animation: `slow-drift ${15 + (i % 15)}s ease-in-out infinite`,
                            animationDelay: `${(i % 7) * 0.8}s`,
                        }}
                    />
                ))}

            </div>


            {/* Content */}
            <div className="relative z-10 container mx-auto px-6 pt-32 pb-20">

                {/* Main grid */}
                <div className="grid lg:grid-cols-2 gap-12 items-center">


                    {/* LEFT COLUMN */}
                    <div className="space-y-8">

                        {/* Badge */}
                        <div className="animate-fade-in">

                            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#20b2a6]/30 text-sm text-[#20b2a6]">

                                <span className="w-2 h-2 rounded-full bg-[#20b2a6] animate-pulse" />

                                Software Engineer - Front end specialist

                            </span>

                        </div>


                        {/* Heading */}
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-white animate-fade-in animation-delay-100">

                            Crafting{" "}

                            <span className="text-[#20b2a6] glow-text">
                                digital
                            </span>

                            <br />

                            experiences with

                            <br />

                            <span className="font-serif italic font-normal">
                                precision.
                            </span>

                        </h1>


                        {/* Description */}
                        <p className="mt-6 text-lg text-gray-400 max-w-lg animate-fade-in animation-delay-300">

                            Hi, I'm King Divine Ogieriakhi - a software engineer
                            specializing in front end development, React, Next.js
                            and TypeScript. I build scalable, performant
                            applications that users love.

                        </p>


                        {/* CTA */}
                        <div className="mt-8 animate-fade-in animation-delay-400">

                            {/* Contact link */}
                            <a href="#contact">

                                <button
                                    type="button"
                                    className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#20b2a6] text-black font-semibold hover:opacity-90 transition-all duration-300"
                                >

                                    Contact me

                                    <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />

                                </button>

                            </a>

                        </div>


                        {/* Social links */}
                        <div className="flex items-center gap-5 mt-8 animate-fade-in animation-delay-500">

                            <span className="text-sm text-gray-400">
                                Follow Me:
                            </span>


                            <a
                                href="https://github.com/divineogieriakhi"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-[#20b2a6] transition-colors"
                            >
                                GitHub
                            </a>


                            <a
                                href="https://web.facebook.com/profile.php?id=100086023635641"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-[#20b2a6] transition-colors"
                            >
                                Facebook
                            </a>


                            <a
                                href="https://www.instagram.com/just_divine47/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-[#20b2a6] transition-colors"
                            >
                                Instagram
                            </a>

                        </div>

                    </div>


                    {/* RIGHT COLUMN */}
                    <div className="relative animate-fade-in animation-delay-300">

                        {/* Profile image */}
                        <div className="relative max-w-md mx-auto">

                            {/* Glow */}
                            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/30 via-transparent to-primary/10 blur-2xl animate-pulse" />


                            {/* Glass card */}
                            <div className="relative glass rounded-3xl p-2 glow-boarder">

                                <img
                                    src="/me.jpeg"
                                    alt="Divine Ogieriakhi"
                                    className="w-full aspect-[4/5] object-cover rounded-2xl"
                                />


                                {/* Available badge */}
                                <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float">

                                    <div className="flex items-center gap-3">

                                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />

                                        <span className="text-sm font-medium text-white">
                                            Available for Work
                                        </span>

                                    </div>

                                </div>


                                {/* Experience badge */}
                                <div className="absolute -top-4 -left-4 glass rounded-xl px-4 py-3 animate-float animation-delay-500">

                                    <div className="text-2xl font-bold text-primary">
                                        3+
                                    </div>

                                    <div className="text-xs text-muted-foreground">
                                        Years of Exp.
                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>


                {/* Skills */}
                <div className="mt-20 animate-fade-in animation-delay-600">

                    <p className="text-sm text-gray-400 mb-6 text-center">
                        Technologies I work with
                    </p>


                    {/* Marquee container */}
                    <div className="relative overflow-hidden">

                        {/* Left fade */}
                        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-r from-[#0f1418] to-transparent z-10 pointer-events-none" />


                        {/* Right fade */}
                        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-l from-[#0f1418] to-transparent z-10 pointer-events-none" />


                        {/* Moving track */}
                        <div className="marquee-track">

                            {/* First set */}
                            <div className="flex gap-4 shrink-0 pr-4">

                                {skills.map((skill, idx) => (
                                    <div
                                        key={`first-${idx}`}
                                        className="skill-pill"
                                    >
                                        {skill}
                                    </div>
                                ))}

                            </div>


                            {/* Exact duplicate */}
                            <div className="flex gap-4 shrink-0 pr-4">

                                {skills.map((skill, idx) => (
                                    <div
                                        key={`second-${idx}`}
                                        className="skill-pill"
                                    >
                                        {skill}
                                    </div>
                                ))}

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    )
}