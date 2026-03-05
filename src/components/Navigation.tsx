'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
    const pathname = usePathname();

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'About', href: '/about' },
        { name: 'Medicinal Plants', href: '#plants' },
        { name: 'Blog', href: '#blog' },
        { name: 'Videos', href: '#videos' },
        { name: 'Book Store', href: '#store' },
        { name: 'Contact', href: '#contact' },
    ];

    const isActive = (href: string) => {
        if (href === '/' && pathname === '/') return true;
        if (href.startsWith('/') && href !== '/' && pathname.startsWith(href)) return true;
        // For hashes, we just default to false for now as they are on the same page
        return false;
    };

    return (
        <nav className="hidden lg:flex items-center gap-2 text-sm">
            {navLinks.map((link) => {
                // Handle cross-page hash links: if link is a hash and we aren't on home, prepend "/"
                const href = link.href.startsWith('#') && pathname !== '/' ? `/${link.href}` : link.href;

                return (
                    <Link
                        key={link.name}
                        href={href}
                        className={`px-5 py-2.5 rounded-lg transition-all duration-300 font-medium ${isActive(link.href)
                            ? 'bg-brand-accent text-brand-dark'
                            : 'text-white hover:text-white/80 hover:bg-white/5'
                            }`}
                    >
                        {link.name}
                    </Link>
                );
            })}
        </nav>
    );
}
