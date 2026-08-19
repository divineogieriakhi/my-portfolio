"use client"

import { Quote, Star } from "lucide-react"

const testimonials = [
    {
        name: "David Okafor",
        role: "Frontend Developer",
        message:
            "Divine has a strong eye for detail and knows how to turn an idea into a clean, modern interface. His attention to both design and functionality really stands out.",
    },
    {
        name: "Michael Johnson",
        role: "Software Developer",
        message:
            "Working with Divine was a great experience. He is curious, hardworking, and always willing to improve his work. The final result was better than expected.",
    },
    {
        name: "Daniel Williams",
        role: "Product Designer",
        message:
            "Divine understands that a good website is more than just code. He focuses on creating experiences that look great, feel smooth, and are easy to use.",
    },
]

export const Testimonials = () => {
    return (
        <section
            id="testimonials"
            className="relative overflow-hidden bg-[#0f1418] py-32"
        >

            {/* Background glow */}
            <div className="absolute inset-0 pointer-events-none">

                <div className="absolute left-1/2 top-20 h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-[#20b2a6]/10 blur-[140px]" />

                <div className="absolute -bottom-40 -left-40 h-[350px] w-[350px] rounded-full bg-[#20b2a6]/5 blur-[120px]" />

                <div className="absolute -right-40 top-1/2 h-[400px] w-[400px] rounded-full bg-[#20b2a6]/5 blur-[130px]" />

            </div>

            <div className="relative z-10 mx-auto max-w-6xl px-6">

                {/* Heading */}
                <div className="mx-auto mb-16 max-w-2xl text-center">

                    <p className="mb-4 text-sm uppercase tracking-[0.2em] text-[#20b2a6]">
                        Testimonials
                    </p>

                    <h2 className="text-4xl font-bold text-white md:text-5xl">
                        What People Say
                    </h2>

                    <p className="mt-5 text-gray-400">
                        A few words from people I've worked with and shared
                        projects with along my development journey.
                    </p>

                </div>

                {/* Cards */}
                <div className="grid gap-8 md:grid-cols-3">

                    {testimonials.map((testimonial, index) => (

                        <div
                            key={testimonial.name}
                            className="group glass relative rounded-2xl p-7 transition-all duration-500 hover:-translate-y-3 hover:border-[#20b2a6]/40 hover:shadow-[0_20px_60px_rgba(32,178,166,0.12)]"
                            style={{
                                animationDelay: `${index * 150}ms`,
                            }}
                        >

                            {/* Quote icon */}
                            <div className="mb-6 flex items-center justify-between">

                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#20b2a6]/10 text-[#20b2a6]">
                                    <Quote className="h-5 w-5" />
                                </div>

                                {/* Stars */}
                                <div className="flex gap-1">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <Star
                                            key={i}
                                            className="h-4 w-4 fill-[#20b2a6] text-[#20b2a6]"
                                        />
                                    ))}
                                </div>

                            </div>

                            {/* Message */}
                            <p className="leading-relaxed text-gray-400">
                                "{testimonial.message}"
                            </p>

                            {/* Person */}
                            <div className="mt-8 flex items-center gap-4 border-t border-white/10 pt-6">

                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#20b2a6]/10 font-semibold text-[#20b2a6]">
                                    {testimonial.name.charAt(0)}
                                </div>

                                <div>
                                    <h3 className="font-semibold text-white">
                                        {testimonial.name}
                                    </h3>

                                    <p className="text-sm text-gray-500">
                                        {testimonial.role}
                                    </p>
                                </div>

                            </div>

                            {/* Hover glow */}
                            <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-[#20b2a6]/0 via-transparent to-[#20b2a6]/0 transition duration-500 group-hover:from-[#20b2a6]/5 group-hover:to-[#20b2a6]/10" />

                        </div>

                    ))}

                </div>

            </div>

        </section>
    )
}