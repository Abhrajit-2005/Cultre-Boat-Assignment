import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import AboutPage from './AboutPage';
import SiteHeader from './SiteHeader';
import './style.css';

const categories = [
    'All',
    'Fashion',
    'Accessories',
    'Lifestyle',
    'Beauty',
    'Food',
    'Decor/Home',
    'Creators',
];

const clients = [
    { name: '52 North Realty', category: 'Lifestyle' },
    {
        name: 'Aashima Behl',
        category: 'Fashion',
        images: ['/aashima.webp', '/aashima-2.webp', '/aashima-3.webp'],
        instagramUrl: 'https://www.instagram.com/aashimabehl',
    },
    { name: 'Amayra by Bagrecha Gems', category: 'Accessories' },
    { name: 'Amiraah', category: 'Fashion' },
];

function SocialPage() {
    const [cat, setCat] = useState('All');
    const [q, setQ] = useState('');
    const [active, setActive] = useState(clients[1]);
    const [slide, setSlide] = useState(0);
    const [mobilePortfolioOpen, setMobilePortfolioOpen] = useState(false);

    const list = clients.filter(
        (client) =>
            (cat === 'All' || client.category === cat) &&
            client.name.toLowerCase().includes(q.toLowerCase()),
    );

    function pick(client) {
        setActive(client);
        setSlide(0);
    }

    function openClientPortfolio(client) {
        pick(client);

        if (window.matchMedia('(max-width: 700px)').matches) {
            setMobilePortfolioOpen(true);
        }
    }

    function filter(category, search) {
        setCat(category);
        setQ(search);

        const next = clients.filter(
            (client) =>
                (category === 'All' || client.category === category) &&
                client.name.toLowerCase().includes(search.toLowerCase()),
        );

        if (!next.includes(active)) {
            pick(next[0] || null);
        }
    }

    const imgs = active?.images || [];

    return (
        <>
            <main className="social-page">
                <div className="intro">
                    <div>
                        <small>THE STUDIO / 03</small>
                        <h1>
                            Social<span>.</span>
                        </h1>
                    </div>
                    <p>A closer look at the brands and stories in our orbit.</p>
                </div>

                <nav className="category-nav" aria-label="Filter clients">
                    {categories.map((category) => (
                        <button
                            key={category}
                            aria-pressed={cat === category}
                            onClick={() => filter(category, q)}
                        >
                            {category}
                        </button>
                    ))}
                </nav>

                <section className="workspace">
                    <aside>
                        <div className="listhead">
                            <small>
                                CLIENT INDEX / {String(list.length).padStart(2, '0')}
                            </small>
                            <input
                                aria-label="Search clients"
                                placeholder="Search clients…"
                                value={q}
                                onChange={(event) => filter(cat, event.target.value)}
                            />
                        </div>

                        <div className="clientlist">
                            {list.map((client) => (
                                <button
                                    className={`client ${
                                        active === client ? 'selected' : ''
                                    }`}
                                    key={client.name}
                                    onClick={() => openClientPortfolio(client)}
                                    aria-pressed={active === client}
                                >
                                    <span>
                                        <small>{client.category}</small>
                                        <strong>{client.name}</strong>
                                    </span>
                                    <span>↗</span>
                                </button>
                            ))}
                            {!list.length && (
                                <p>No matching clients in this demo.</p>
                            )}
                        </div>
                    </aside>

                    <article aria-live="polite">
                        {active ? (
                            <>
                                <div className="projecthead">
                                    <div>
                                        <small>
                                            {active.category} / SOCIAL PORTFOLIO
                                        </small>
                                        <h2>{active.name}</h2>
                                    </div>
                                    <span className="index">
                                        {String(clients.indexOf(active) + 1).padStart(
                                            2,
                                            '0',
                                        )}
                                    </span>
                                </div>

                                {imgs.length ? (
                                    <>
                                        <div className="stage">
                                            <button
                                                aria-label="Previous image"
                                                onClick={() =>
                                                    setSlide(
                                                        (slide + imgs.length - 1) %
                                                            imgs.length,
                                                    )
                                                }
                                            >
                                                ←
                                            </button>
                                            <a
                                                className="imagebutton"
                                                href={active.instagramUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`Visit ${active.name} on Instagram`}
                                            >
                                                <img
                                                    src={imgs[slide]}
                                                    alt={`${active.name} social portfolio ${
                                                        slide + 1
                                                    }`}
                                                />
                                            </a>
                                            <button
                                                aria-label="Next image"
                                                onClick={() =>
                                                    setSlide((slide + 1) % imgs.length)
                                                }
                                            >
                                                →
                                            </button>
                                        </div>

                                        <div className="gallery">
                                            <div className="thumbs">
                                                {imgs.map((src, index) => (
                                                    <button
                                                        key={src}
                                                        aria-label={`View image ${
                                                            index + 1
                                                        }`}
                                                        aria-pressed={index === slide}
                                                        onClick={() => setSlide(index)}
                                                    >
                                                        <img src={src} alt="" />
                                                    </button>
                                                ))}
                                            </div>
                                            <small>
                                                {slide + 1} / {imgs.length} · CLICK
                                                IMAGE TO VIEW INSTAGRAM
                                            </small>
                                        </div>
                                    </>
                                ) : (
                                    <div className="empty">
                                        <span>◌</span>
                                        <p>
                                            Portfolio imagery not supplied for this
                                            client.
                                        </p>
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="empty">
                                Select a client to explore their work.
                            </div>
                        )}
                    </article>
                </section>

                {mobilePortfolioOpen && active && (
                    <div
                        className="mobile-portfolio-backdrop"
                        onClick={() => setMobilePortfolioOpen(false)}
                    >
                        <section
                            className="mobile-portfolio-modal"
                            role="dialog"
                            aria-modal="true"
                            aria-label={`${active.name} portfolio`}
                            onClick={(event) => event.stopPropagation()}
                        >
                            <div className="mobile-portfolio-header">
                                <div>
                                    <small>{active.category} / SOCIAL PORTFOLIO</small>
                                    <h2>{active.name}</h2>
                                </div>
                                <button
                                    className="mobile-portfolio-close"
                                    aria-label="Close portfolio"
                                    onClick={() => setMobilePortfolioOpen(false)}
                                >
                                    ×
                                </button>
                            </div>

                            {imgs.length ? (
                                <>
                                    <div className="mobile-portfolio-image">
                                        <button
                                            aria-label="Previous image"
                                            onClick={() =>
                                                setSlide(
                                                    (slide + imgs.length - 1) %
                                                        imgs.length,
                                                )
                                            }
                                        >
                                            ←
                                        </button>
                                        <a
                                            className="mobile-portfolio-image-link"
                                            href={active.instagramUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`Visit ${active.name} on Instagram`}
                                        >
                                            <img
                                                src={imgs[slide]}
                                                alt={`${active.name} social portfolio ${
                                                    slide + 1
                                                }`}
                                            />
                                        </a>
                                        <button
                                            aria-label="Next image"
                                            onClick={() =>
                                                setSlide((slide + 1) % imgs.length)
                                            }
                                        >
                                            →
                                        </button>
                                    </div>
                                    <div className="thumbs">
                                        {imgs.map((src, index) => (
                                            <button
                                                key={src}
                                                aria-label={`View image ${index + 1}`}
                                                aria-pressed={index === slide}
                                                onClick={() => setSlide(index)}
                                            >
                                                <img src={src} alt="" />
                                            </button>
                                        ))}
                                    </div>
                                </>
                            ) : (
                                <div className="empty">
                                    <span>◌</span>
                                    <p>
                                        Portfolio imagery not supplied for this client.
                                    </p>
                                </div>
                            )}
                        </section>
                    </div>
                )}

                <footer className="social-footer">
                    <span>CULTRE BOAT / SOCIAL</span>
                    <span>Independent creative studio</span>
                </footer>
            </main>
        </>
    );
}

function App() {
    const isAboutPage =
        window.location.pathname.replace(/\/+$/, '') === '/about-us';

    useEffect(() => {
        document.title = isAboutPage
            ? 'About Us — Cultre Boat'
            : 'Social — Cultre Boat';
    }, [isAboutPage]);

    return (
        <>
            <SiteHeader currentPage={isAboutPage ? 'about' : 'social'} />
            {isAboutPage ? <AboutPage /> : <SocialPage />}
        </>
    );
}

createRoot(document.getElementById('root')).render(<App />);
