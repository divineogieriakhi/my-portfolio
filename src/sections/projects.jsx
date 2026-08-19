"use client"

import { useEffect, useRef } from "react"

const projects = [
    {
        image: "/projects/portfolio.png",
        title: "Personal Portfolio",
        description:
            "A modern developer portfolio designed to showcase my skills, projects, experience, and journey as a software developer.",
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        live: "#",
        github: "#",
    },

    {
        image: "/projects/weather.png",
        title: "Weather app",
        description:
            "A professional website that uses real time api to check the weather of any place.",
        technologies: ["React", "Tailwind CSS", "JavaScript"],
        live: "https://divineogieriakhi.github.io/mobile-weather/",
        github: "https://github.com/divineogieriakhi/mobile-weather",
    },

    {
        image: "/projects/testimonials.png",
        title: "Testimonials Page",
        description:
            "A responsive testimonials page designed to showcase customer feedback through clean, structured cards, profile imagery, and a polished user-focused layout.",
        technologies: ["HTML", "CSS", "JavaScript"],
        live: "https://divineogieriakhi.github.io/Testimonials-1/",
        github: "https://github.com/divineogieriakhi/Testimonials-1",
    },

    {
        image: "/projects/birthday.png",
        title: "Interactive Birthday Experience",
        description:
            "A personalized interactive website created to turn a simple birthday message into a memorable digital experience with animations and visual storytelling.",
        technologies: ["HTML", "CSS", "JavaScript"],
        live: "https://divineogieriakhi.github.io/birthday/",
        github: "https://github.com/divineogieriakhi/birthday",
    },
]

export const Projects = () => {
    const sectionRef = useRef(null)

    useEffect(() => {
        const cards = sectionRef.current?.querySelectorAll(".project-card")

        if (!cards) return

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("project-visible")
                    }
                })
            },
            {
                threshold: 0.15,
            }
        )

        cards.forEach((card) => observer.observe(card))

        return () => observer.disconnect()
    }, [])

    const handleMouseMove = (e, card) => {
        const rect = card.getBoundingClientRect()

        const x = e.clientX - rect.left
        const y = e.clientY - rect.top

        const rotateX = ((y - rect.height / 2) / rect.height) * -6
        const rotateY = ((x - rect.width / 2) / rect.width) * 6

        card.style.transform = `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateY(-8px)
        `
    }

    const handleMouseLeave = (card) => {
        card.style.transform = ""
    }

    return (
        <section
            id="projects"
            ref={sectionRef}
            className="relative overflow-hidden bg-[#0f1418] py-32"
        >

            {/* Background glow */}
            <div className="absolute inset-0 pointer-events-none">

                <div className="absolute top-20 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#20b2a6]/10 blur-[140px] animate-pulse" />

                <div className="absolute -bottom-40 right-0 h-[400px] w-[400px] rounded-full bg-[#20b2a6]/10 blur-[120px]" />

                <div className="absolute top-1/2 -left-40 h-[350px] w-[350px] rounded-full bg-[#20b2a6]/5 blur-[120px]" />

            </div>

            {/* Floating particles */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">

                {Array.from({ length: 20 }).map((_, i) => (
                    <span
                        key={i}
                        className="absolute h-1 w-1 rounded-full bg-[#20b2a6]/40 animate-project-particle"
                        style={{
                            top: `${(i * 47) % 100}%`,
                            left: `${(i * 71) % 100}%`,
                            animationDelay: `${i * 0.4}s`,
                        }}
                    />
                ))}

            </div>

            <div className="relative z-10 mx-auto max-w-6xl px-6">

                {/* Heading */}
                <div className="projects-heading mb-16 text-center">

                    <p className="mb-4 text-sm uppercase tracking-[0.2em] text-[#20b2a6]">
                        My Work
                    </p>

                    <h2 className="text-4xl font-bold text-white md:text-5xl">
                        Featured Projects
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-gray-400">
                        A collection of projects I've built while exploring
                        modern web development, design, and interactive experiences.
                    </p>

                </div>

                {/* Projects */}
                <div className="grid gap-8 md:grid-cols-2">

                    {projects.map((project, index) => (

                        <div
                            key={project.title}
                            className="project-card glass group overflow-hidden rounded-2xl"
                            style={{
                                transitionDelay: `${index * 120}ms`,
                            }}
                            onMouseMove={(e) =>
                                handleMouseMove(e, e.currentTarget)
                            }
                            onMouseLeave={(e) =>
                                handleMouseLeave(e.currentTarget)
                            }
                        >

                            {/* Image */}
                            <div className="relative aspect-video overflow-hidden">

                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                                />

                                {/* Image glow */}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0f1418] via-transparent to-transparent opacity-70" />

                                <div className="absolute inset-0 bg-[#20b2a6]/0 transition duration-500 group-hover:bg-[#20b2a6]/10" />

                                {/* Project number */}
                                <div className="absolute right-4 top-4 rounded-full border border-white/10 bg-[#0f1418]/70 px-3 py-1 text-xs text-gray-300 backdrop-blur-md">
                                    0{index + 1}
                                </div>

                            </div>

                            {/* Content */}
                            <div className="p-6">

                                <h3 className="mb-3 text-2xl font-semibold text-white transition-colors duration-300 group-hover:text-[#20b2a6]">
                                    {project.title}
                                </h3>

                                <p className="mb-5 leading-relaxed text-gray-400">
                                    {project.description}
                                </p>

                                {/* Technologies */}
                                <div className="mb-6 flex flex-wrap gap-2">

                                    {project.technologies.map((technology) => (

                                        <span
                                            key={technology}
                                            className="rounded-full border border-[#20b2a6]/20 bg-[#20b2a6]/10 px-3 py-1.5 text-xs text-[#20b2a6] transition duration-300 hover:border-[#20b2a6]/60 hover:bg-[#20b2a6]/20"
                                        >
                                            {technology}
                                        </span>

                                    ))}

                                </div>

                                {/* Links */}
                                <div className="flex gap-6 border-t border-white/10 pt-5">

                                    {project.live !== "#" && (
                                        <a
                                            href={project.live}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-sm text-white transition hover:text-[#20b2a6]"
                                        >
                                            Live Demo →
                                        </a>
                                    )}

                                    {project.github !== "#" && (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-sm text-gray-400 transition hover:text-[#20b2a6]"
                                        >
                                            GitHub →
                                        </a>
                                    )}

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    )
}