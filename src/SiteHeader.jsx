import React, { useState } from 'react';

const socialLinks = [
    { href: '/', label: 'Social', page: 'social' },
    { href: '/about-us', label: 'About', page: 'about' },
    {
        href: 'https://www.cultreboat.com/contact',
        label: 'Contact',
        page: 'contact',
    },
];

export default function SiteHeader({ currentPage }) {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="site-header" id="top">
            <a className="site-brand" href="/" aria-label="Cultre Boat home">
                <span aria-hidden="true">⚓</span>
                <span aria-hidden="true">◌</span>
                <span aria-hidden="true">♜</span>
                <b>CULTRE BOAT</b>
            </a>

            <button
                className="menu-toggle"
                type="button"
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={menuOpen}
                aria-controls="site-navigation"
                onClick={() => setMenuOpen(!menuOpen)}
            >
                <span />
                <span />
            </button>

            <nav
                className={`site-navigation${menuOpen ? ' is-open' : ''}`}
                id="site-navigation"
                aria-label="Main navigation"
            >
                {socialLinks.map(({ href, label, page }) => (
                    <a
                        key={page}
                        href={href}
                        aria-current={currentPage === page ? 'page' : undefined}
                        onClick={() => setMenuOpen(false)}
                    >
                        {label}
                        {page === 'contact' && <span aria-hidden="true"> ↗</span>}
                    </a>
                ))}
            </nav>
        </header>
    );
}
