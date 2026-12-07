function Footer() {
    const navLinks = [
        { name: "Home", href: "#home" },
        { name: "Jobs", href: "#jobs" },
        { name: "Interview Prep", href: "#preparation" },
        { name: "Career Advice", href: "#advice" },
        { name: "About", href: "#about" },
    ];
    const socialMediaLinks = [
        { name: "Whatsapp", href: "https://whatsapp.com/channel/0029VbEL2Qp2ER6mCszz9l2u" },
        { name: "Instagram", href: "https://www.instagram.com/jobavas2026/" }
    ]
    return (
        <footer>
            <div className="bg-[#142D4E] max-w-7xl p-3 text-white px-10">
                <div className="flex flex-col gap-3 border-b border-gray-100 pb-5">
                    <div className="flex justify-between">
                        <h3 className="text-4xl font-bold">Jobavas.</h3>
                        <span className="bg-green-300 text-green-700 rounded-2xl p-1">Trust-first careers</span>
                    </div>
                    <p className="text-sm font-medium">Your next opportunity starts here.</p>
                    <p className="text-md font-semibold">Real Opportunities. Practical Guidance.</p>
                </div>
                <div className="mt-5 grid grid-cols-2 border-b border-gray-100 pb-5">
                    <div className="flex flex-col gap-2">
                        <h4 className="font-semibold text-2xl">Explore</h4>
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-md font-medium transition hover:text-[#D69A16]"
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
                                className="text-md font-medium transition hover:text-[#D69A16]"
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>
                </div>
                <div className="m-4 text-center">
                    <span className="tracking-widest text-xs">© 2026 Jobavas. All rights reserved.</span>
                </div>
            </div>
        </footer>
    )
}
export default Footer;