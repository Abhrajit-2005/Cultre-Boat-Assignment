import React, { useEffect, useRef, useState } from 'react';
import './about.css';

const studioImages = [
    {
        src: '/about/studio-01.webp',
        alt: 'Behind the scenes at Cultre Boat',
        caption: 'A studio in motion',
    },
    {
        src: '/about/studio-02.webp',
        alt: 'The Cultre Boat team working together',
        caption: 'Good work, made together',
    },
    {
        src: '/about/studio-03.webp',
        alt: 'A moment from behind the scenes at Cultre Boat',
        caption: 'Ideas finding their way',
    },
];

const crewRoles = [
    {
        title: 'Marketers',
        description: 'Find the clearest way for a brand to meet its people.',
    },
    {
        title: 'Copywriters',
        description: 'Give ideas a voice people want to listen to.',
    },
    {
        title: 'Thinkers',
        description: 'Ask better questions and turn them into direction.',
    },
    {
        title: 'Social media enthusiasts',
        description: 'Keep brands part of the conversations that matter.',
    },
    {
        title: 'Visual designers',
        description: 'Build expressive visual worlds that feel unmistakable.',
    },
];

const stages = [
    {
        number: '01',
        title: 'Decode the brand',
        description:
            'Brand positioning and strategy that define who the brand is and who it speaks to.',
        icon: 'compass',
    },
    {
        number: '02',
        title: 'Shape the identity',
        description:
            'Brand identity, visual vocabulary and tone of voice that carry the story consistently.',
        icon: 'pen',
    },
    {
        number: '03',
        title: 'Create across media',
        description:
            'Print and digital design, campaigns and collateral built from one brand system.',
        icon: 'layers',
    },
    {
        number: '04',
        title: 'Amplify and grow',
        description:
            'Content creation and management, influencer collaboration and creative consultancy to build retention.',
        icon: 'lighthouse',
    },
];

const socialProfiles = [
    { label: 'Facebook', href: 'https://www.facebook.com/CultreBoat/' },
    { label: 'Instagram', href: 'https://www.instagram.com/cultreboat/' },
    {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/company/cultre-boat',
    },
];

function CompassIllustration() {
    return (
        <div className="compass-art" aria-hidden="true">
            <svg viewBox="0 0 480 480" role="presentation">
                <circle className="compass-orbit" cx="240" cy="240" r="205" />
                <circle className="compass-ring" cx="240" cy="240" r="166" />
                <circle className="compass-ring compass-ring-inner" cx="240" cy="240" r="118" />
                <path className="compass-cross" d="M240 30v420M30 240h420M92 92l296 296m0-296L92 388" />
                <path className="compass-needle" d="m240 112 27 128-27 128-27-128z" />
                <circle className="compass-center" cx="240" cy="240" r="8" />
                <text x="240" y="58" textAnchor="middle">N</text>
                <text x="422" y="246" textAnchor="middle">E</text>
                <text x="240" y="438" textAnchor="middle">S</text>
                <text x="58" y="246" textAnchor="middle">W</text>
            </svg>
            <span className="compass-note">FIND YOUR NORTH</span>
        </div>
    );
}

function StageIcon({ name }) {
    if (name === 'compass') {
        return (
            <svg viewBox="0 0 48 48" aria-hidden="true">
                <circle cx="24" cy="24" r="17" />
                <path d="m30 18-4 9-9 4 4-9 9-4Z" />
                <path d="M24 4v5m0 30v5M4 24h5m30 0h5" />
            </svg>
        );
    }

    if (name === 'pen') {
        return (
            <svg viewBox="0 0 48 48" aria-hidden="true">
                <path d="m29 9 10 10M12 36l4-11L31 10a5 5 0 0 1 7 7L23 32l-11 4Z" />
                <path d="m16 25 7 7M10 40h28" />
            </svg>
        );
    }

    if (name === 'layers') {
        return (
            <svg viewBox="0 0 48 48" aria-hidden="true">
                <path d="m24 7 19 10-19 10L5 17 24 7Z" />
                <path d="m5 24 19 10 19-10M5 31l19 10 19-10" />
            </svg>
        );
    }

    return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
            <path d="M14 41h20M18 41V22h12v19M15 22h18l-3-7H18l-3 7ZM24 15V7m0 0 7 5h-7" />
            <path d="M21 27h6m-6 6h6" />
        </svg>
    );
}

function ImageLightbox({ images, activeIndex, setActiveIndex, onClose }) {
    const dialogRef = useRef(null);

    useEffect(() => {
        function onKeyDown(event) {
            if (event.key === 'Escape') {
                onClose();
            } else if (event.key === 'ArrowRight') {
                setActiveIndex((activeIndex + 1) % images.length);
            } else if (event.key === 'ArrowLeft') {
                setActiveIndex((activeIndex + images.length - 1) % images.length);
            } else if (event.key === 'Tab') {
                const focusable = dialogRef.current?.querySelectorAll(
                    'button:not([disabled])',
                );
                if (!focusable?.length) return;

                const first = focusable[0];
                const last = focusable[focusable.length - 1];
                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault();
                    first.focus();
                }
            }
        }

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', onKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [activeIndex, images.length, onClose, setActiveIndex]);

    return (
        <div
            className="about-lightbox"
            onClick={onClose}
            role="presentation"
        >
            <div
                className="about-lightbox-dialog"
                role="dialog"
                aria-modal="true"
                aria-label="Behind the scenes photo viewer"
                ref={dialogRef}
                onClick={(event) => event.stopPropagation()}
            >
                <div className="lightbox-controls">
                    <span>
                        {String(activeIndex + 1).padStart(2, '0')} /{' '}
                        {String(images.length).padStart(2, '0')}
                    </span>
                    <button
                        type="button"
                        className="lightbox-close"
                        onClick={onClose}
                        autoFocus
                    >
                        Close <span aria-hidden="true">×</span>
                    </button>
                </div>
                <div className="lightbox-image-wrap">
                    <button
                        type="button"
                        className="lightbox-arrow"
                        aria-label="Previous photo"
                        onClick={() =>
                            setActiveIndex(
                                (activeIndex + images.length - 1) % images.length,
                            )
                        }
                    >
                        ←
                    </button>
                    <img
                        src={images[activeIndex].src}
                        alt={images[activeIndex].alt}
                    />
                    <button
                        type="button"
                        className="lightbox-arrow"
                        aria-label="Next photo"
                        onClick={() =>
                            setActiveIndex((activeIndex + 1) % images.length)
                        }
                    >
                        →
                    </button>
                </div>
                <p>{images[activeIndex].caption}</p>
            </div>
        </div>
    );
}

function StatsSection() {
    const sectionRef = useRef(null);
    const [hasEntered, setHasEntered] = useState(false);
    const [years, setYears] = useState(0);
    const [brands, setBrands] = useState(0);

    useEffect(() => {
        if (
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
            setYears(10);
            setBrands(50);
        }
    }, []);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return undefined;

        if (!('IntersectionObserver' in window)) {
            setHasEntered(true);
            return undefined;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setHasEntered(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.35 },
        );
        observer.observe(section);

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!hasEntered) return undefined;

        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches;
        if (reducedMotion) {
            setYears(10);
            setBrands(50);
            return undefined;
        }

        const start = performance.now();
        const duration = 1300;
        let frameId;

        function animate(now) {
            const progress = Math.min((now - start) / duration, 1);
            const easedProgress = 1 - (1 - progress) ** 3;
            setYears(Math.round(10 * easedProgress));
            setBrands(Math.round(50 * easedProgress));

            if (progress < 1) {
                frameId = requestAnimationFrame(animate);
            }
        }

        frameId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(frameId);
    }, [hasEntered]);

    return (
        <section className="about-stats" ref={sectionRef} aria-label="Our experience">
            <div className="stats-intro">
                <span className="section-kicker">05 — EXPERIENCE</span>
                <p>Good stories take time. We’ve spent ours making them matter.</p>
            </div>
            <div className="stat">
                <strong>
                    {years}
                    <span>+</span>
                </strong>
                <span>Years of making</span>
            </div>
            <div className="stat">
                <strong>
                    {brands}
                    <span>+</span>
                </strong>
                <span>Brands served</span>
            </div>
            <svg className="stats-mark" viewBox="0 0 90 90" aria-hidden="true">
                <circle cx="45" cy="45" r="34" />
                <path d="M45 11v68M11 45h68m-58-24 48 48m0-48L21 69" />
            </svg>
        </section>
    );
}

export default function AboutPage() {
    const [activeRole, setActiveRole] = useState(null);
    const [activeStage, setActiveStage] = useState(0);
    const [lightboxIndex, setLightboxIndex] = useState(null);
    const lightboxTriggerRef = useRef(null);
    const timelineRef = useRef(null);

    function closeLightbox() {
        setLightboxIndex(null);
        lightboxTriggerRef.current?.focus();
    }

    // Scroll-reveal
    useEffect(() => {
        const elements = document.querySelectorAll(
            '.about-page [data-reveal]',
        );
        if (!('IntersectionObserver' in window)) {
            elements.forEach((element) => element.classList.add('is-visible'));
            return undefined;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.14 },
        );

        elements.forEach((element) => observer.observe(element));
        return () => observer.disconnect();
    }, []);

    // Mobile scroll-driven timeline
    useEffect(() => {
        const wrap = timelineRef.current;
        if (!wrap) return undefined;

        const mobileQuery = window.matchMedia('(max-width: 800px)');
        const NODE = 72; // keep in sync with the CSS node size
        const GAP = 32; // keep in sync with the CSS list gap
        let frameId = null;

        function update() {
            frameId = null;
            const items = wrap.querySelectorAll('.timeline-list > li');

            if (!mobileQuery.matches) {
                items.forEach((item) => item.style.removeProperty('--fill'));
                return;
            }

            const focus = window.innerHeight * 0.55;
            let current = 0;

            items.forEach((item, index) => {
                const rect = item.getBoundingClientRect();
                if (rect.top <= focus) current = index;

                const length = rect.height + GAP - NODE;
                const fill = Math.min(
                    Math.max((focus - (rect.top + NODE)) / length, 0),
                    1,
                );
                item.style.setProperty('--fill', fill.toFixed(3));
            });

            setActiveStage(current);
        }

        function requestUpdate() {
            if (frameId === null) frameId = requestAnimationFrame(update);
        }

        update();
        window.addEventListener('scroll', requestUpdate, { passive: true });
        window.addEventListener('resize', requestUpdate);
        return () => {
            window.removeEventListener('scroll', requestUpdate);
            window.removeEventListener('resize', requestUpdate);
            if (frameId !== null) cancelAnimationFrame(frameId);
        };
    }, []);

    return (
        <main className="about-page">
            <section className="about-hero" aria-labelledby="about-title">
                <div className="hero-current hero-current-one" aria-hidden="true" />
                <div className="hero-current hero-current-two" aria-hidden="true" />
                <div className="about-hero-copy">
                    <span className="section-kicker">01 — WHO WE ARE</span>
                    <h1 id="about-title">
                        Everybody loves
                        <br />
                        a good <em>story.</em>
                    </h1>
                    <p className="hero-subtitle">And we love to build them.</p>
                    <p className="hero-description">
                        We’re a creative studio for brand strategy and digital
                        creation, building meaningful experiences in close
                        partnership with the people behind each brand.
                    </p>
                    <a className="text-link" href="#studio">
                        Discover our story <span aria-hidden="true">↓</span>
                    </a>
                </div>
                <CompassIllustration />
                <span className="hero-coordinate" aria-hidden="true">
                    28° 36’ N &nbsp; 77° 12’ E
                </span>
            </section>

            <section className="studio-section about-section" id="studio">
                <div className="studio-intro">
                    <div className="studio-heading" data-reveal>
                        <span className="section-kicker">02 — OUR STUDIO</span>
                        <h2>Where ideas<br />come to life.</h2>
                    </div>
                    <div className="studio-copy" data-reveal>
                        <p>
                            We’re a creative studio that specializes in brand
                            strategy and digital creation, and we believe the best
                            work happens when we work closely with our clients.
                        </p>
                        <p>
                            Together, we make meaningful digital experiences with
                            clarity, character and a story worth sharing.
                        </p>
                    </div>
                </div>
                <figure className="studio-photo studio-photo-main" data-reveal>
                    <button
                        className="studio-photo-trigger"
                        type="button"
                        onClick={(event) => {
                            lightboxTriggerRef.current = event.currentTarget;
                            setLightboxIndex(0);
                        }}
                        aria-label="View larger photo: Inside the studio"
                    >
                        <img
                            src={studioImages[0].src}
                            alt={studioImages[0].alt}
                            loading="lazy"
                            decoding="async"
                        />
                    </button>
                    <figcaption>
                        <span>01 / Inside the studio</span>
                        <span>View photo ↗</span>
                    </figcaption>
                </figure>
                <div className="studio-side-column" data-reveal>
                    <figure className="studio-photo studio-photo-small">
                        <button
                            className="studio-photo-trigger"
                            type="button"
                            onClick={(event) => {
                                lightboxTriggerRef.current = event.currentTarget;
                                setLightboxIndex(1);
                            }}
                            aria-label="View larger photo: A shared point of view"
                        >
                            <img
                                src={studioImages[1].src}
                                alt={studioImages[1].alt}
                                loading="lazy"
                                decoding="async"
                            />
                        </button>
                        <figcaption>
                            <span>02 / A shared point of view</span>
                            <span>View photo ↗</span>
                        </figcaption>
                    </figure>
                    <div className="studio-feature">
                        <h3>The work is better together.</h3>
                        <p>
                            Collaboration is at the heart of everything we
                            create.
                        </p>
                    </div>
                </div>
            </section>

            <section className="journal-section about-section">
                <div className="journal-heading" data-reveal>
                    <div>
                        <span className="section-kicker">03 — BEHIND THE SCENES</span>
                        <h2>A journal from<br />the journey.</h2>
                    </div>
                    <p>
                        The conversations, collaboration and little in-between
                        moments that make the work what it is.
                    </p>
                </div>
                <div className="journal-grid">
                    {studioImages.map((image, index) => (
                        <figure
                            className={`journal-image journal-image-${index + 1}`}
                            data-reveal
                            key={image.src}
                        >
                            <button
                                type="button"
                                onClick={(event) => {
                                    lightboxTriggerRef.current = event.currentTarget;
                                    setLightboxIndex(index);
                                }}
                                aria-label={`View larger photo: ${image.caption}`}
                            >
                                <img
                                    src={image.src}
                                    alt={image.alt}
                                    loading="lazy"
                                    decoding="async"
                                />
                                <span className="journal-expand" aria-hidden="true">
                                    ↗
                                </span>
                            </button>
                            <figcaption>
                                <span>{image.caption}</span>
                                <span>0{index + 1}</span>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </section>

            <section className="crew-section about-section">
                <div className="crew-heading" data-reveal>
                    <span className="section-kicker">04 — OUR PEOPLE</span>
                    <h2>Different minds.<br /><em>One creative tide.</em></h2>
                </div>
                <div className="crew-intro" data-reveal>
                    <p>
                        Marketers, copywriters, thinkers, social media
                        enthusiasts, visual designers and, most importantly,
                        communicators.
                    </p>
                    <span aria-hidden="true">A CREW THAT LISTENS FIRST</span>
                </div>
                <div className="crew-roles" data-reveal>
                    {crewRoles.map((role, index) => (
                        <button
                            className={`crew-role${activeRole === index ? ' is-active' : ''
                                }`}
                            type="button"
                            key={role.title}
                            aria-pressed={activeRole === index}
                            aria-describedby={`crew-role-description-${index}`}
                            onClick={() => setActiveRole(index)}
                            onMouseEnter={() => setActiveRole(index)}
                            onFocus={() => setActiveRole(index)}
                        >
                            <span className="crew-role-number">
                                0{index + 1}
                            </span>
                            <span className="crew-role-title">{role.title}</span>
                            <span
                                className="crew-role-description"
                                id={`crew-role-description-${index}`}
                            >
                                {role.description}
                            </span>
                            <span className="crew-role-arrow" aria-hidden="true">
                                ↗
                            </span>
                        </button>
                    ))}
                </div>
            </section>

            <StatsSection />

            <section className="voyage-section about-section">
                <div className="voyage-heading" data-reveal>
                    <span className="section-kicker">06 — HOW WE WORK</span>
                    <h2>How we <em>navigate.</em></h2>
                    <p>
                        Every good voyage starts with a direction. Here’s how we
                        find ours, together.
                    </p>
                </div>
                <div className="timeline-wrap" data-reveal ref={timelineRef}>
                    <svg
                        className="timeline-route"
                        viewBox="0 0 1000 100"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                    >
                        <path
                            vectorEffect="non-scaling-stroke"
                            d="M0 50 C40 30 85 30 125 50 S312 90 375 50 S562 10 625 50 S812 90 875 50 S960 30 1000 50"
                        />
                    </svg>
                    <ol className="timeline-list">
                        {stages.map((stage, index) => (
                            <li
                                key={stage.number}
                                className={
                                    activeStage === index
                                        ? 'is-active'
                                        : index < activeStage
                                            ? 'is-passed'
                                            : ''
                                }
                            >
                                <button
                                    type="button"
                                    className="timeline-select"
                                    aria-pressed={activeStage === index}
                                    onClick={() => setActiveStage(index)}
                                >
                                    <span className="timeline-node">
                                        <StageIcon name={stage.icon} />
                                    </span>
                                    <span className="timeline-number">
                                        CHAPTER {stage.number}
                                    </span>
                                    <span className="timeline-title">
                                        {stage.title}
                                    </span>
                                    <span className="timeline-description">
                                        {stage.description}
                                    </span>
                                </button>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="contact-cta">
                <svg className="cta-current" viewBox="0 0 1440 240" aria-hidden="true">
                    <path d="M-20 110c160-70 240 60 400 0s240-60 400 0 240 60 400 0 240-70 400 0" />
                    <path d="M-20 160c160-70 240 60 400 0s240-60 400 0 240 60 400 0 240-70 400 0" />
                </svg>
                <span className="section-kicker">READY TO SET SAIL?</span>
                <h2>Every great story<br />begins somewhere.</h2>
                <p>Let’s create yours.</p>
                <a
                    className="contact-button"
                    href="https://www.cultreboat.com/contact"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Let’s talk <span aria-hidden="true">↗</span>
                </a>
                <span className="cta-anchor" aria-hidden="true">⚓</span>
            </section>

            <footer className="about-footer">
                <a className="footer-brand" href="/" aria-label="Cultre Boat home">
                    ⚓ &nbsp; CULTRE BOAT
                </a>
                <span className="footer-note">Independent creative studio</span>
                <nav aria-label="Social media">
                    {socialProfiles.map((profile) => (
                        <a
                            href={profile.href}
                            key={profile.label}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {profile.label}
                        </a>
                    ))}
                </nav>
                <a className="back-to-top" href="#top">
                    Back to top ↑
                </a>
            </footer>

            {lightboxIndex !== null && (
                <ImageLightbox
                    images={studioImages}
                    activeIndex={lightboxIndex}
                    setActiveIndex={setLightboxIndex}
                    onClose={closeLightbox}
                />
            )}
        </main>
    );
}