
import { useState } from "react";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const navLinks = [
        { name: "Home", href: "#home" },
        { name: "Jobs", href: "#jobs" },
        { name: "Interview Prep", href: "#preparation" },
        { name: "Career Advice", href: "#advice" },
        { name: "About", href: "#about" },
    ];

    return (
        <nav className="sticky top-0 z-50 bg-white shadow-sm">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

                <a href="#home" className="text-2xl font-bold text-[#142D4E]">
                    Jobavas<span className="text-[#F5B942]">.</span>
                </a>

                <div className="hidden items-center gap-8 md:flex">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-[#25364A] transition hover:text-[#D69A16]"
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                <a
                    href="#jobs"
                    className="hidden rounded-lg bg-[#142D4E] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#203F66] md:block"
                >
                    Explore Jobs
                </a>

                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="text-2xl text-[#142D4E] md:hidden"
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? "✕" : "☰"}
                </button>
            </div>

            {menuOpen && (
                <div className="flex flex-col gap-4 border-t border-gray-100 bg-white px-6 py-5 md:hidden">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                            className="font-medium text-[#25364A]"
                        >
                            {link.name}
                        </a>
                    ))}
                </div>
            )}
        </nav>
    );
}

export default Navbar;
