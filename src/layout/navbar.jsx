import { Button } from "@/components/Button"
import { Menu, X } from "lucide-react"
import { useState } from "react"

const navLinks = [
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" },
    { href: "#testimonials", label: "Testimonials" },
]

export const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    return (
        <header className="fixed top-0 left-0 right-0 bg-transparent py-5 z-50">

            <nav className="container mx-auto px-6 flex items-center justify-between">

                {/* Logo */}
                <a
                    href="#"
                    className="text-xl font-bold tracking-tight hover:text-primary"
                >
                    KDO<span className="text-pretty">.</span>
                </a>


                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-1">

                    <div className="glass rounded-full px-2 py-1 flex items-center gap-1">

                        {navLinks.map((link, index) => (
                            <a
                                href={link.href}
                                key={index}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-full hover:bg-surface"
                            >
                                {link.label}
                            </a>
                        ))}

                    </div>

                </div>


                {/* Desktop CTA */}
                <div className="hidden md:block">

                    <a href="#contact">

                        <Button size="sm">
                            Contact Me
                        </Button>

                    </a>

                </div>


                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="md:hidden p-2 text-foreground"
                >
                    {isMobileMenuOpen ? (
                        <X size={24} />
                    ) : (
                        <Menu size={24} />
                    )}
                </button>

            </nav>


            {/* Mobile Menu */}
            {isMobileMenuOpen && (

                <div className="md:hidden glass-strong animate-fade-in">

                    <div className="container mx-auto px-6 py-6 flex flex-col gap-4">

                        {navLinks.map((link, index) => (
                            <a
                                href={link.href}
                                key={index}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-lg text-muted-foreground hover:text-foreground py-2"
                            >
                                {link.label}
                            </a>
                        ))}


                        {/* Mobile Contact */}
                        <a
                            href="#contact"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            <Button>
                                Contact Me
                            </Button>
                        </a>

                    </div>

                </div>

            )}

        </header>
    )
}