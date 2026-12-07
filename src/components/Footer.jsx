function Footer() {
    const navLinks = [
        { name: "Home", href: "#home" },
        { name: "Jobs", href: "#jobs" },
        { name: "Interview Prep", href: "#preparation" },
        { name: "Career Advice", href: "#advice" },
        { name: "About", href: "#about" },
    ];
    const socialMediaLinks = [
        { name: "WhatsApp", href: "https://whatsapp.com/channel/0029VbEL2Qp2ER6mCszz9l2u" },
        { name: "Instagram", href: "https://www.instagram.com/jobavas2026/" }
    ]
    return (
        <footer className="bg-[#142D4E] text-white">
            <div className="mx-auto max-w-7xl px-6 py-10">
                <div className="flex flex-col gap-3 border-b border-gray-100 pb-5">
                    <div className="flex justify-between items-center">
                        <h3 className="text-4xl font-bold">Jobavas.</h3>
                        <span className="bg-green-100 text-green-900 rounded-full px-2 py-1 inline-block 
                        h-8 font-semibold">Trust-first careers</span>
                    </div>
                    <p className="text-sm font-medium">Your next opportunity starts here.</p>
                    <p className="text-base font-semibold">Real Opportunities. Practical Guidance.</p>
                    <p className="max-w-xl text-sm leading-relaxed text-gray-300">
                        Discover genuine job opportunities and get practical guidance
                        to prepare for your next career move.
                    </p>
                </div>
                <div className="mt-5 grid grid-cols-1 gap-8 md:grid-cols-2 border-b border-gray-100 pb-5">
                    <div className="flex flex-col gap-2">
                        <h4 className="font-semibold text-2xl">Explore</h4>
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-base font-medium transition hover:text-[#D69A16]"
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>
                    <div className="flex flex-col gap-2">
                        <h4 className="font-semibold text-2xl">Connect</h4>
                        {socialMediaLinks.map(link => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-base font-medium transition hover:text-[#D69A16]"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>
                </div>
                <div className="mt-5 text-center">
                    <span className="tracking-widest text-xs">© 2026 Jobavas. All rights reserved.</span>
                </div>
            </div>
        </footer>
    )
}
export default Footer;