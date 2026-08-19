"use client"

import { useState } from "react"
import {
    Mail,
    Phone,
    MapPin,
    ArrowUpRight,
    Send,
    CheckCircle,
    AlertCircle,
} from "lucide-react"

const contactInfo = [
    {
        icon: Mail,
        label: "Email",
        value: "divineogieriakhi399@gmail.com",
        href: "mailto:divineogieriakhi399@gmail.com",
    },
    {
        icon: Phone,
        label: "Phone",
        value: "+234 (0) 9127357211",
        href: "tel:+2349127357211",
    },
    {
        icon: MapPin,
        label: "Location",
        value: "Nigeria FCT Abuja",
        href: "#",
    },
]

export const Contact = () => {
    const [loading, setLoading] = useState(false)
    const [status, setStatus] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()

        setLoading(true)
        setStatus("")

        const form = e.currentTarget
        const formData = new FormData(form)

        formData.append(
            "access_key",
            "fd146eb2-a9a9-4a23-96b2-9f50cce834cd"
        )

        formData.append(
            "subject",
            "New Message From Divine's Portfolio"
        )

        formData.append(
            "from_name",
            "Divine's Portfolio"
        )

        const data = Object.fromEntries(formData.entries())

        try {
            const response = await fetch(
                "https://api.web3forms.com/submit",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json",
                    },
                    body: JSON.stringify(data),
                }
            )

            const result = await response.json()

            console.log("Web3Forms response:", result)

            if (response.ok && result.success) {
                setStatus("success")
                form.reset()
            } else {
                setStatus(
                    result.message ||
                    "Something went wrong. Please try again."
                )
            }
        } catch (error) {
            console.error("Form error:", error)

            setStatus(
                "Unable to send your message. Please check your internet connection and try again."
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <section
            id="contact"
            className="py-32 relative overflow-hidden bg-[#0f1418]"
        >

            {/* ================= BACKGROUND GLOW ================= */}

            <div className="absolute inset-0 pointer-events-none">

                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#20b2a6]/10 blur-[160px]" />

                <div className="absolute left-[-200px] top-1/2 w-[450px] h-[450px] rounded-full bg-[#20b2a6]/5 blur-[140px]" />

                <div className="absolute right-[-200px] bottom-0 w-[500px] h-[500px] rounded-full bg-[#20b2a6]/10 blur-[150px]" />

            </div>


            {/* ================= FLOATING DOTS ================= */}

            <div className="absolute inset-0 overflow-hidden pointer-events-none">

                {Array.from({ length: 30 }).map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1.5 h-1.5 rounded-full bg-[#20b2a6] opacity-40"
                        style={{
                            top: `${(i * 37) % 100}%`,
                            left: `${(i * 61) % 100}%`,
                            animation: `slow-drift ${
                                15 + (i % 7) * 2
                            }s ease-in-out infinite`,
                            animationDelay: `${i * 200}ms`,
                        }}
                    />
                ))}

            </div>


            {/* ================= CONTENT ================= */}

            <div className="container mx-auto px-6 relative z-10">

                {/* HEADER */}

                <div className="max-w-3xl mx-auto text-center animate-fade-in">

                    <p className="text-[#20b2a6] text-sm font-medium uppercase tracking-[0.25em]">
                        Get In Touch
                    </p>

                    <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold text-white">
                        Let's build something{" "}
                        <span className="text-[#20b2a6]">
                            amazing.
                        </span>
                    </h2>

                    <p className="mt-6 text-gray-400 text-lg leading-relaxed">
                        Have a project in mind, an idea you want to bring
                        to life, or simply want to say hello? I'd love to
                        hear from you.
                    </p>

                </div>


                {/* ================= CONTACT INFO ================= */}

                <div className="max-w-5xl mx-auto mt-16 grid md:grid-cols-3 gap-6">

                    {contactInfo.map((item, idx) => {
                        const Icon = item.icon

                        return (
                            <a
                                key={item.label}
                                href={item.href}
                                className="group relative glass rounded-2xl p-6 overflow-hidden animate-fade-in transition-all duration-500 hover:-translate-y-2 hover:border-[#20b2a6]/40"
                                style={{
                                    animationDelay: `${200 + idx * 150}ms`,
                                }}
                            >

                                {/* Glow */}

                                <div className="absolute -inset-10 bg-[#20b2a6]/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                <div className="relative">

                                    <div className="w-12 h-12 rounded-xl bg-[#20b2a6]/10 border border-[#20b2a6]/20 flex items-center justify-center text-[#20b2a6] group-hover:bg-[#20b2a6] group-hover:text-[#0f1418] transition-all duration-500">

                                        <Icon className="w-5 h-5" />

                                    </div>

                                    <p className="mt-5 text-sm text-gray-500">
                                        {item.label}
                                    </p>

                                    <p className="mt-1 text-white font-medium break-words">
                                        {item.value}
                                    </p>

                                </div>

                                <ArrowUpRight
                                    className="absolute top-6 right-6 w-5 h-5 text-gray-600 group-hover:text-[#20b2a6] transition"
                                />

                            </a>
                        )
                    })}

                </div>


                {/* ================= MESSAGE FORM ================= */}

                <div className="max-w-4xl mx-auto mt-16 animate-fade-in animation-delay-400">

                    <div className="relative glass rounded-3xl p-6 md:p-10 overflow-hidden">

                        {/* Form glow */}

                        <div className="absolute -top-40 -right-40 w-[400px] h-[400px] rounded-full bg-[#20b2a6]/10 blur-[120px] pointer-events-none" />

                        <div className="relative">

                            <div className="flex items-center gap-4 mb-8">

                                <div className="w-12 h-12 rounded-xl bg-[#20b2a6]/10 border border-[#20b2a6]/20 flex items-center justify-center text-[#20b2a6]">

                                    <Mail className="w-5 h-5" />

                                </div>

                                <div>

                                    <h3 className="text-2xl font-bold text-white">
                                        Send me a message
                                    </h3>

                                    <p className="text-gray-500 text-sm mt-1">
                                        I'll get back to you as soon as possible.
                                    </p>

                                </div>

                            </div>


                            <form
                                onSubmit={handleSubmit}
                                className="space-y-6"
                            >

                                {/* NAME + EMAIL */}

                                <div className="grid md:grid-cols-2 gap-6">

                                    <div>

                                        <label
                                            htmlFor="name"
                                            className="block text-sm text-gray-400 mb-2"
                                        >
                                            Your Name
                                        </label>

                                        <input
                                            id="name"
                                            name="name"
                                            type="text"
                                            required
                                            placeholder="Divine"
                                            className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-600 outline-none transition focus:border-[#20b2a6]/60 focus:bg-[#20b2a6]/5"
                                        />

                                    </div>


                                    <div>

                                        <label
                                            htmlFor="email"
                                            className="block text-sm text-gray-400 mb-2"
                                        >
                                            Your Email
                                        </label>

                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            required
                                            placeholder="you@example.com"
                                            className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-600 outline-none transition focus:border-[#20b2a6]/60 focus:bg-[#20b2a6]/5"
                                        />

                                    </div>

                                </div>


                                {/* SUBJECT */}

                                <div>

                                    <label
                                        htmlFor="message_subject"
                                        className="block text-sm text-gray-400 mb-2"
                                    >
                                        Subject
                                    </label>

                                    <input
                                        id="message_subject"
                                        name="message_subject"
                                        type="text"
                                        required
                                        placeholder="What would you like to talk about?"
                                        className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-600 outline-none transition focus:border-[#20b2a6]/60 focus:bg-[#20b2a6]/5"
                                    />

                                </div>


                                {/* MESSAGE */}

                                <div>

                                    <label
                                        htmlFor="message"
                                        className="block text-sm text-gray-400 mb-2"
                                    >
                                        Message
                                    </label>

                                    <textarea
                                        id="message"
                                        name="message"
                                        required
                                        rows={7}
                                        placeholder="Tell me about your project..."
                                        className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-600 outline-none resize-none transition focus:border-[#20b2a6]/60 focus:bg-[#20b2a6]/5"
                                    />

                                </div>


                                {/* SUCCESS MESSAGE */}

                                {status === "success" && (

                                    <div className="flex items-center gap-3 rounded-xl border border-green-500/20 bg-green-500/10 px-4 py-4 text-green-400">

                                        <CheckCircle className="w-5 h-5 shrink-0" />

                                        <p className="text-sm">
                                            Message sent successfully!
                                            I'll get back to you soon.
                                        </p>

                                    </div>

                                )}


                                {/* ERROR MESSAGE */}

                                {status && status !== "success" && (

                                    <div className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-4 text-red-400">

                                        <AlertCircle className="w-5 h-5 shrink-0" />

                                        <p className="text-sm">
                                            {status}
                                        </p>

                                    </div>

                                )}


                                {/* SUBMIT */}

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="group w-full md:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-[#20b2a6] text-[#0f1418] font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(32,178,166,0.25)] disabled:opacity-60 disabled:cursor-not-allowed"
                                >

                                    {loading ? (
                                        <>
                                            <span className="w-5 h-5 border-2 border-[#0f1418]/30 border-t-[#0f1418] rounded-full animate-spin" />
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            Send Message

                                            <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                        </>
                                    )}

                                </button>

                            </form>

                        </div>

                    </div>

                </div>


                {/* ================= STATUS ================= */}

                <div className="mt-16 text-center">

                    <div className="inline-flex items-center gap-3 glass rounded-full px-5 py-3">

                        <span className="relative flex w-3 h-3">

                            <span className="absolute inset-0 rounded-full bg-[#20b2a6] animate-ping opacity-75" />

                            <span className="relative w-3 h-3 rounded-full bg-[#20b2a6]" />

                        </span>

                        <span className="text-sm text-gray-300">
                            Available for new opportunities
                        </span>

                    </div>

                </div>

            </div>

        </section>
    )
}