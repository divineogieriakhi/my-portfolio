import {
    Code2,
    Layers,
    Zap,
    Palette,
    Rocket
} from "lucide-react"

const features = [
    {
        icon: Code2,
        title: "Clean Code",
        description:
            "I write clean, readable, and maintainable code that makes projects easier to understand, improve, and scale."
    },
    {
        icon: Layers,
        title: "Modern Development",
        description:
            "I build modern web experiences using React, Next.js, TypeScript, and other technologies that keep applications fast and scalable."
    },
    {
        icon: Zap,
        title: "Performance Focused",
        description:
            "I care about speed and smooth experiences, optimizing applications so users can interact with them quickly and effortlessly."
    },
    {
        icon: Palette,
        title: "Creative Interfaces",
        description:
            "I combine development and creativity to build interfaces that feel polished, interactive, and genuinely enjoyable to use."
    },
    {
        icon: Rocket,
        title: "Always Learning",
        description:
            "I'm constantly learning, experimenting, and improving my skills so I can build better products and take on more challenging projects."
    },
]
export const About = () =>{
    return( 
    <section id= "about"className="py-32 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
            <div className="grid lg:grid-col-2 gap-16 items-center">
                {/* left column */}
                <div className="space-y-8 ">
                    <div className="animate-fade-in">
                    <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                        About Me
                    </span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in-delay-100 text-secondary-foreground">
                    Building the future,
                    <span className="font-serif italic font-normal text-white"> One component at a time.</span>
                </h2>

                <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
                    <p>
                        I'm a passionate software developer focused on building modern, responsive, and engaging web experiences. I enjoy turning ideas into functional products and paying attention to the small details that make a website feel unique. My main focus is frontend development, where I work with technologies like React, Next.js, TypeScript, and Tailwind CSS.
                    </p>
                    <br />
                    <p>
                        I believe good development is about more than writing code that works. I care about creating experiences that are intuitive, visually appealing, responsive, and easy to maintain. Whether I'm building a simple landing page or a larger application, I try to combine clean code with thoughtful design.
                    </p>
                    <br />
                    <p>
                        I'm the kind of developer who enjoys experimenting, breaking things, fixing them, and learning from the process. I'm constantly exploring new technologies and techniques that can help me become better at what I do. Every project is an opportunity to improve my skills and build something better than the last.
                    </p>
                </div>

                <div className="glass rounded-2xl p-6 glow-border animate-fade-in  animation-delay-400">
                    <p className="text-lg font-medium italic text-foreground">
                        I bring a combination of creativity, curiosity, and problem-solving to my development work. I enjoy taking a blank screen and turning it into something interactive and meaningful. I'm especially interested in creating interfaces with smooth animations, strong visual design, and a great user experience.
                    </p>
                </div>
            </div>
          {/* Right column */}
<div className="grid sm:grid-cols-2 gap-6 animate-fade-in animation-delay-200">
    {features.map((item, idx) => (
        <div
            key={idx}
            className="glass rounded-2xl p-6"
        >
            <item.icon className="w-8 h-8 text-primary mb-4" />

            <h3 className="text-xl font-semibold text-white mb-2">
                {item.title}
            </h3>

            <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
            </p>
        </div>
    ))}
</div>
            </div>
        </div>
    </section>
    )
}
