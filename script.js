document.addEventListener('DOMContentLoaded', () => {

    /* ============ LUCIDE ICONS ============ */
    if (window.lucide) lucide.createIcons();

    /* ============ LOADER — fast dismiss ============ */
    const loader = document.getElementById('loader');
    if (loader) {
        document.body.style.overflow = 'hidden';
        setTimeout(() => {
            loader.classList.add('hidden');
            document.body.style.overflow = '';
            startHeroAnimation();
        }, 850);
    } else {
        startHeroAnimation();
    }


    /* ============ NAVBAR ============ */
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const y = window.scrollY;
        navbar.classList.toggle('scrolled', y > 40);

        /* active nav link */
        document.querySelectorAll('section[id]').forEach(sec => {
            const link = document.querySelector(`.nav-links a[href="#${sec.id}"]`);
            if (!link) return;
            const top = sec.offsetTop - 100;
            const bottom = top + sec.offsetHeight;
            link.style.color = (y >= top && y < bottom) ? 'var(--blue)' : '';
        });

        /* scroll-to-top */
        scrollTopBtn?.classList.toggle('visible', y > 500);
        lastScroll = y;
    }, { passive: true });

    /* ============ MOBILE NAV ============ */
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
        });
        navLinks.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    /* ============ SCROLL-TO-TOP ============ */
    const scrollTopBtn = document.getElementById('scrollTop');
    scrollTopBtn?.addEventListener('click', e => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* ============ PROJECT FILTERS ============ */
    const filterBtns = document.querySelectorAll('.pf-btn');
    const projectCards = document.querySelectorAll('#projectsGrid .project-card');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;
            projectCards.forEach(card => {
                if (filter === 'all' || card.dataset.tech === filter) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    /* ============ ROLE TYPER ============ */
    const roles = [
        'Full-Stack Web Developer',
        'Laravel & PHP Expert',
        'React.js Specialist',
        'Shopify Developer',
        'WordPress Developer',
        'API Architect',
        'UI/UX Implementer'
    ];
    let roleIdx = 0;
    const roleEl = document.getElementById('roleText');
    if (roleEl) {
        setInterval(() => {
            roleIdx = (roleIdx + 1) % roles.length;
            roleEl.style.opacity = '0';
            roleEl.style.transform = 'translateY(-6px)';
            setTimeout(() => {
                roleEl.textContent = roles[roleIdx];
                roleEl.style.transition = 'none';
                roleEl.style.transform = 'translateY(6px)';
                roleEl.style.opacity = '0';
                requestAnimationFrame(() => {
                    requestAnimationFrame(() => {
                        roleEl.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                        roleEl.style.opacity = '1';
                        roleEl.style.transform = 'translateY(0)';
                    });
                });
            }, 280);
        }, 2800);
        roleEl.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    }

    /* ============ INTERSECTION OBSERVER — fade-in sections ============ */
    const io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                io.unobserve(e.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll(
        '.section-header, .highlight-card, .service-card, .timeline-item, ' +
        '.project-card, .skills-category, .achievement-card, ' +
        '.edu-card, .contact-left, .contact-right, .metric-item'
    ).forEach((el, i) => {
        el.classList.add('fade-in');
        el.style.transitionDelay = `${(i % 6) * 0.06}s`;
        io.observe(el);
    });

    /* ============ COUNTER ANIMATION ============ */
    const counterIO = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (!e.isIntersecting) return;
            counterIO.unobserve(e.target);
            const el = e.target;
            const target = parseInt(el.dataset.target, 10);
            const dur = 1200;
            const start = performance.now();
            const update = (now) => {
                const pct = Math.min((now - start) / dur, 1);
                el.textContent = Math.floor(pct * target);
                if (pct < 1) requestAnimationFrame(update);
                else el.textContent = target;
            };
            requestAnimationFrame(update);
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.metric-num').forEach(el => counterIO.observe(el));

    /* ============ HERO ENTRANCE (GSAP) ============ */
    function startHeroAnimation() {
        if (!window.gsap) return;
        gsap.registerPlugin(ScrollTrigger);

        gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.6 } })
            .from('.badge', { y: 16, opacity: 0, duration: 0.5 })
            .from('.hero-title', { y: 30, opacity: 0, duration: 0.7 }, '-=0.25')
            .from('.hero-roles', { y: 16, opacity: 0 }, '-=0.45')
            .from('.hero-description', { y: 16, opacity: 0 }, '-=0.35')
            .from('.hero-cta', { y: 16, opacity: 0, duration: 0.5 }, '-=0.3')
            .from('.hero-socials', { y: 10, opacity: 0, duration: 0.4 }, '-=0.25')
            .from('.hero-code-block', { x: 50, opacity: 0, duration: 0.8 }, '-=0.7')
            .from('.float-badge', { scale: 0.7, opacity: 0, stagger: 0.12, duration: 0.4, ease: 'back.out(1.4)' }, '-=0.4');
    }
    /* ============ WHATSAPP FORM ============ */
    const whatsappForm = document.getElementById('whatsappForm');
    if (whatsappForm) {
        whatsappForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('wa-name').value;
            const subject = document.getElementById('wa-subject').value;
            const message = document.getElementById('wa-message').value;
            const phone = "918442030903";
            const text = `Hi Ajay, my name is ${name}. I'm inquiring about: ${subject}. Message: ${message}`;
            const encodedText = encodeURIComponent(text);
            window.open(`https://wa.me/${phone}?text=${encodedText}`, '_blank');
        });
    }

    /* Refresh Lucide Icons (critical for dynamic icons) */
    if (window.lucide) lucide.createIcons();
});
