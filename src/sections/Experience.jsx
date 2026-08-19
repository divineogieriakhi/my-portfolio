"use client"

const experiences = [
    {
        year: "2026 — Present",
        role: "Software Developer",
        company: "Freelance / Personal Projects",
        description:
            "Building modern web applications and interactive digital experiences while continuously improving my skills in frontend and full-stack development.",
        technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
        year: "2025 — 2026",
        role: "Frontend Developer",
        company: "Personal Development",
        description:
            "Focused on creating responsive, modern interfaces and turning ideas into functional websites with strong attention to usability and visual design.",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
    },
    {
        year: "2024 — 2025",
        role: "Web Developer",
        company: "Learning & Building",
        description:
            "Started developing real-world websites and applications while learning the foundations of modern web development, Git, APIs, and responsive design.",
        technologies: ["JavaScript", "Git", "APIs", "CSS"],
    },
]

export const Experience = () => {
    return (
        <section
            id="experience"
            className="relative overflow-hidden bg-[#0f1418] py-32"
        >

            {/* Background glow */}
            <div className="absolute inset-0 pointer-events-none">

                <div className="absolute top-20 left-1/3 h-[450px] w-[450px] rounded-full bg-[#20b2a6]/10 blur-[140px]" />

                <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-[#20b2a6]/5 blur-[130px]" />

            </div>

            <div className="relative z-10 mx-auto max-w-6xl px-6">

                {/* Heading */}
                <div className="mx-auto mb-20 max-w-2xl text-center">

                    <p className="mb-4 text-sm uppercase tracking-[0.2em] text-[#20b2a6]">
                        My Journey
                    </p>

                    <h2 className="text-4xl font-bold text-white md:text-5xl">
                        Experience
                    </h2>

                    <p className="mt-5 text-gray-400">
                        My journey as a developer, from learning the fundamentals
                        to building real-world digital experiences.
                    </p>

                </div>

                {/* Timeline */}
                <div className="relative">

                    {/* Timeline line */}
                    <div className="absolute left-[9px] top-0 hidden h-full w-px bg-gradient-to-b from-[#20b2a6] via-[#20b2a6]/30 to-transparent md:left-1/2 md:block" />

                    <div className="space-y-12">

                        {experiences.map((experience, index) => (

                            <div
                                key={experience.year}
                                className={`relative grid md:grid-cols-2 md:gap-16 ${
                                    index % 2 === 0
                                        ? ""
                                        : "md:text-right"
                                }`}
                            >

                                {/* Timeline dot */}
                                <div className="absolute left-0 top-6 hidden h-5 w-5 -translate-x-1/2 rounded-full border-4 border-[#0f1418] bg-[#20b2a6] shadow-[0_0_20px_rgba(32,178,166,0.7)] md:left-1/2 md:block" />

                                {/* Content */}
                                <div
                                    className={`glass rounded-2xl p-7 transition duration-500 hover:-translate-y-2 hover:border-[#20b2a6]/40 ${
                                        index % 2 === 0
                                            ? "md:col-start-1"
                                            : "md:col-start-2"
                                    }`}
                                >

                                    <span className="text-sm font-medium text-[#20b2a6]">
                                        {experience.year}
                                    </span>

                                    <h3 className="mt-3 text-2xl font-semibold text-white">
                                        {experience.role}
                                    </h3>

                                    <p className="mt-1 text-sm text-gray-500">
                                        {experience.company}
                                    </p>

                                    <p className="mt-5 leading-relaxed text-gray-400">
                                        {experience.description}
                                    </p>

                                    {/* Technologies */}
                                    <div
                                        className={`mt-6 flex flex-wrap gap-2 ${
                                            index % 2 === 0
                                                ? ""
                                                : "md:justify-end"
                                        }`}
                                    >

                                        {experience.technologies.map(
                                            (technology) => (
                                                <span
                                                    key={technology}
                                                    className="rounded-full border border-[#20b2a6]/20 bg-[#20b2a6]/10 px-3 py-1.5 text-xs text-[#20b2a6]"
                                                >
                                                    {technology}
                                                </span>
                                            )
                                        )}

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </div>

        </section>
    )
}