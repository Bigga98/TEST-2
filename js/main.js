// ============================================
// ANTIGRAVITY - WEBDESIGNER PORTFOLIO
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuLinks = document.querySelectorAll('.mobile-menu__link, .mobile-menu__cta');

    // ============================================
    // Header Scroll Effect
    // ============================================
    const darkHero = document.querySelector('.tjenester-hero');
    const tjenesterSection = document.getElementById('tjenester');
    const showcaseWrapper = document.querySelector('.showcase-wrapper');

    function handleScroll() {
        if (window.scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Handle dark header transition on tjenester page
        if (darkHero && header.classList.contains('header--dark')) {
            const heroBottom = darkHero.offsetTop + darkHero.offsetHeight;
            const headerHeight = header.offsetHeight;

            if (window.scrollY + headerHeight > heroBottom) {
                header.classList.add('header--light');
            } else {
                header.classList.remove('header--light');
            }
        }

        // Handle header color change on homepage when over dark sections
        if (!header.classList.contains('header--dark')) {
            const headerHeight = header.offsetHeight;
            const scrollPos = window.scrollY + headerHeight;
            let isOverDark = false;

            // Check tjenester section
            if (tjenesterSection) {
                const sectionTop = tjenesterSection.offsetTop;
                const sectionBottom = sectionTop + tjenesterSection.offsetHeight;
                if (scrollPos > sectionTop && scrollPos < sectionBottom) {
                    isOverDark = true;
                }
            }

            // Check showcase wrapper section
            if (showcaseWrapper) {
                const showcaseTop = showcaseWrapper.offsetTop;
                const showcaseBottom = showcaseTop + showcaseWrapper.offsetHeight;
                if (scrollPos > showcaseTop && scrollPos < showcaseBottom) {
                    isOverDark = true;
                }
            }

            if (isOverDark) {
                header.classList.add('header--over-dark');
            } else {
                header.classList.remove('header--over-dark');
            }
        }
    }

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on load

    // ============================================
    // Mobile Menu Toggle
    // ============================================
    function toggleMobileMenu() {
        menuToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');

        // Prevent body scroll when menu is open
        if (mobileMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }

    menuToggle.addEventListener('click', toggleMobileMenu);

    // Close menu when clicking a link
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', function() {
            menuToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close menu on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
            toggleMobileMenu();
        }
    });

    // ============================================
    // Showcase Waves Parallax + Idle Animation
    // ============================================
    const showcaseWavesContainer = document.querySelector('.showcase-waves');
    if (showcaseWavesContainer) {
        let ticking = false;

        const updateWavesParallax = () => {
            const wrapper = document.querySelector('.showcase-wrapper');
            if (!wrapper) return;

            const rect = wrapper.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            // Sjekk om seksjonen er synlig
            if (rect.top < windowHeight && rect.bottom > 0) {
                // Beregn hvor langt inn i seksjonen vi er (0 til 1)
                const progress = (windowHeight - rect.top) / (windowHeight + rect.height);

                // Parallax-verdier basert på scroll - større bevegelse
                const translateY = (progress - 0.5) * 80;
                const translateX = (progress - 0.5) * 50;
                const scale = 1 + (progress - 0.5) * 0.08;

                // Sett CSS custom properties på containeren
                showcaseWavesContainer.style.setProperty('--parallax-y', `${translateY}px`);
                showcaseWavesContainer.style.setProperty('--parallax-x', `${translateX}px`);
                showcaseWavesContainer.style.setProperty('--parallax-scale', scale);
            }

            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateWavesParallax);
                ticking = true;
            }
        });

        // Initial update
        updateWavesParallax();
    }

    // ============================================
    // Smooth Scroll for anchor links
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ============================================
    // Hero Form - Activate Submit Button
    // ============================================
    const urlInput = document.querySelector('.hero-form input[type="url"]');
    const emailInput = document.querySelector('.hero-form input[type="email"]');
    const submitBtn = document.querySelector('.hero-submit');

    function checkHeroForm() {
        if (urlInput && emailInput && submitBtn) {
            if (urlInput.value.length > 0 && emailInput.value.length > 0) {
                submitBtn.classList.add('active');
            } else {
                submitBtn.classList.remove('active');
            }
        }
    }

    if (urlInput && emailInput && submitBtn) {
        urlInput.addEventListener('input', checkHeroForm);
        emailInput.addEventListener('input', checkHeroForm);
    }

    // ============================================
    // Step Cards Fade In Animation
    // ============================================
    const stepCards = document.querySelectorAll('.step-card');

    if (stepCards.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, {
            threshold: 0.2,
            rootMargin: '0px 0px -50px 0px'
        });

        stepCards.forEach(card => {
            observer.observe(card);
        });
    }

    // ============================================
    // Process V2 Steps Animation
    // ============================================
    const processSteps = document.querySelectorAll('.process-v2__step');

    if (processSteps.length > 0) {
        const processObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                // Only trigger if element is coming from below (scrolling down)
                if (entry.isIntersecting && entry.boundingClientRect.top > 100) {
                    entry.target.classList.add('is-visible');
                }
            });
        }, {
            threshold: 0.5,
            rootMargin: '0px 0px -100px 0px'
        });

        // Delay to let page settle, then observe
        setTimeout(() => {
            processSteps.forEach(step => {
                processObserver.observe(step);
            });
        }, 200);
    }

    // ============================================
    // Success Popup
    // ============================================
    const successPopup = document.getElementById('success-popup');
    const popupClose = document.querySelector('.popup-close');
    const popupOverlay = document.querySelector('.popup-overlay');

    function showSuccessPopup() {
        if (successPopup) {
            successPopup.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }
    }

    function hideSuccessPopup() {
        if (successPopup) {
            successPopup.classList.add('hidden');
            document.body.style.overflow = '';
        }
    }

    // Lukk popup ved klikk på lukk-knapp
    if (popupClose) {
        popupClose.addEventListener('click', hideSuccessPopup);
    }

    // Lukk popup ved klikk på overlay
    if (popupOverlay) {
        popupOverlay.addEventListener('click', hideSuccessPopup);
    }

    // Lukk popup med Escape-tasten
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && successPopup && !successPopup.classList.contains('hidden')) {
            hideSuccessPopup();
        }
    });

    // ============================================
    // Contact Popup
    // ============================================
    const contactPopup = document.getElementById('contact-popup');
    const openContactBtn = document.getElementById('openContactPopup');
    const openContactBtns = document.querySelectorAll('[data-open-contact-popup]');
    const closePopupElements = document.querySelectorAll('[data-close-popup]');
    const popupFormView = document.getElementById('popup-form-view');
    const popupSuccessView = document.getElementById('popup-success-view');

    function showContactPopup(prefillData = {}) {
        if (contactPopup) {
            // Reset til skjema-visning
            if (popupFormView) popupFormView.classList.remove('hidden');
            if (popupSuccessView) popupSuccessView.classList.add('hidden');

            // Pre-fyll felt hvis data er gitt
            const websiteInput = document.getElementById('popup-website');
            const emailInput = document.getElementById('popup-email');
            if (websiteInput && prefillData.website) {
                websiteInput.value = prefillData.website;
            }
            if (emailInput && prefillData.email) {
                emailInput.value = prefillData.email;
            }

            contactPopup.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            // Focus first empty input
            const firstInput = contactPopup.querySelector('input');
            if (firstInput) {
                setTimeout(() => {
                    if (websiteInput && !websiteInput.value) {
                        websiteInput.focus();
                    } else if (emailInput && !emailInput.value) {
                        emailInput.focus();
                    } else {
                        const messageInput = document.getElementById('popup-message');
                        if (messageInput) messageInput.focus();
                    }
                }, 100);
            }
        }
    }

    function hideContactPopup() {
        if (contactPopup) {
            contactPopup.classList.add('hidden');
            document.body.style.overflow = '';
        }
    }

    function showPopupSuccessView() {
        if (popupFormView) popupFormView.classList.add('hidden');
        if (popupSuccessView) popupSuccessView.classList.remove('hidden');
    }

    // Open popup - ID-based button
    if (openContactBtn) {
        openContactBtn.addEventListener('click', () => showContactPopup());
    }

    // Open popup - data-attribute buttons (like "Start her" and hero button)
    openContactBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            // Hent verdier fra hero-skjemaet hvis de finnes
            const heroWebsite = document.getElementById('hero-website');
            const heroEmail = document.getElementById('hero-email');

            const prefillData = {
                website: heroWebsite ? heroWebsite.value : '',
                email: heroEmail ? heroEmail.value : ''
            };

            showContactPopup(prefillData);
        });
    });

    // Close popup with close button or overlay
    closePopupElements.forEach(el => {
        el.addEventListener('click', hideContactPopup);
    });

    // Close contact popup with Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && contactPopup && !contactPopup.classList.contains('hidden')) {
            hideContactPopup();
        }
    });

    // ============================================
    // AJAX Form Submission
    // ============================================

    // Contact popup form
    const contactPopupForm = document.getElementById('contact-popup-form');
    if (contactPopupForm) {
        contactPopupForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = new FormData(contactPopupForm);
            formData.append('_subject', 'Ny designforespørsel fra BBMedia');
            formData.append('_cc', 'hanserik_baardseth@gmail.com');
            formData.append('_captcha', 'false');

            const submitButton = contactPopupForm.querySelector('button[type="submit"]');
            const originalText = submitButton.innerHTML;
            submitButton.innerHTML = 'Sender...';
            submitButton.disabled = true;

            fetch('https://formsubmit.co/ajax/birbra.bb@gmail.com', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                // Lukk contact popup og vis den store success popup
                hideContactPopup();
                showSuccessPopup();
                contactPopupForm.reset();
            })
            .catch(error => {
                alert('Noe gikk galt. Vennligst prøv igjen.');
            })
            .finally(() => {
                submitButton.innerHTML = originalText;
                submitButton.disabled = false;
            });
        });
    }

    // Hero form er nå erstattet med en knapp som åpner popup
    // Verdiene fra hero-feltene pre-fylles i popup-skjemaet

    // New site form (ny nettside)
    const newSiteForm = document.getElementById('new-site-form');
    if (newSiteForm) {
        newSiteForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = new FormData(newSiteForm);
            formData.append('_subject', 'Ny designforespørsel - Ny nettside');
            formData.append('_cc', 'hanserik_baardseth@gmail.com');
            formData.append('_captcha', 'false');

            const submitButton = newSiteForm.querySelector('button[type="submit"]');
            const originalText = submitButton.innerHTML;
            submitButton.innerHTML = 'Sender...';
            submitButton.disabled = true;

            fetch('https://formsubmit.co/ajax/birbra.bb@gmail.com', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                showSuccessPopup();
                newSiteForm.reset();
            })
            .catch(error => {
                alert('Noe gikk galt. Vennligst prøv igjen.');
            })
            .finally(() => {
                submitButton.innerHTML = originalText;
                submitButton.disabled = false;
            });
        });
    }

    // ============================================
    // Browser Slideshow - Auto-rotate when visible
    // ============================================
    const slideshows = document.querySelectorAll('.browser-slideshow');

    slideshows.forEach(slideshow => {
        const slides = slideshow.querySelectorAll('.browser-slide');
        if (slides.length < 2) return;

        const interval = parseInt(slideshow.dataset.interval) || 6000;
        let currentIndex = 0;
        let timer = null;

        function nextSlide() {
            slides[currentIndex].classList.remove('active');
            currentIndex = (currentIndex + 1) % slides.length;
            slides[currentIndex].classList.add('active');
        }

        function startSlideshow() {
            if (!timer) {
                timer = setInterval(nextSlide, interval);
            }
        }

        function stopSlideshow() {
            if (timer) {
                clearInterval(timer);
                timer = null;
            }
        }

        // Start/stop slideshow based on visibility
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    startSlideshow();
                } else {
                    stopSlideshow();
                }
            });
        }, {
            threshold: 0.3
        });

        observer.observe(slideshow);
    });

    // ============================================
    // Hero Mockup - 4 Realistic Website Showcase
    // ============================================

    const siteConfigs = [
        { id: 'elektriker', url: 'oslo-elektriker.no' },
        { id: 'kafe', url: 'kaffebart.no' },
        { id: 'nv', url: 'nordic-pure.no' },
        { id: 'frisor', url: 'salong-emma.no' },
        { id: 'nms', url: 'nordiskmalerservice.no' }
    ];

    class MockupAnimator {
        constructor() {
            this.currentIndex = 0; // Start med Oslo Elektriker
            this.urlText = document.getElementById('mockup-url');
            this.sites = document.querySelectorAll('.mock-site');
            this.isFirstLoad = true; // Flagg for raskere første innlasting

            if (!this.sites.length) return;

            this.init();
        }

        init() {
            // Start med første site
            this.showSite(this.currentIndex);
        }

        async showSite(index) {
            const config = siteConfigs[index];
            const site = document.querySelector(`.mock-site[data-site="${config.id}"]`);

            // Raskere timing for første innlasting
            const timing = this.isFirstLoad ? {
                preDelay: 100,
                typeSpeed: 30,
                navDelay: 150,
                contentDelay: 200
            } : {
                preDelay: 500,
                typeSpeed: 80,
                navDelay: 400,
                contentDelay: 600
            };

            // Fjern aktiv klasse fra alle sites
            this.sites.forEach(s => {
                s.classList.remove('active');
                this.removeAnimations(s);
            });

            // Tøm URL
            this.urlText.textContent = '';

            // Vent litt før ny site
            await this.delay(timing.preDelay);

            // Aktiver ny site
            site.classList.add('active');

            // Fase 1: Skriv URL
            await this.typeText(this.urlText, config.url, timing.typeSpeed);

            // Fase 2: Nav glir inn
            await this.delay(timing.navDelay);
            const nav = site.querySelector('.mock-nav') || site.querySelector('.salon-nav') || site.querySelector('.elec-nav') || site.querySelector('.nms-nav') || site.querySelector('.kafe-nav') || site.querySelector('.nv-nav');
            if (nav) nav.classList.add('animate-in');

            // Fase 3: Animer hero-elementer basert på site-type
            await this.delay(timing.contentDelay);
            await this.animateSiteContent(site, config.id, this.isFirstLoad);

            // Sett isFirstLoad til false etter første visning
            if (this.isFirstLoad) {
                this.isFirstLoad = false;
            }

            // Fase 4: Hold ferdig (totalt ca 12 sek per site)
            await this.delay(4500);

            // Gå til neste site
            this.currentIndex = (this.currentIndex + 1) % siteConfigs.length;
            this.showSite(this.currentIndex);
        }

        async animateSiteContent(site, siteId, isFirstLoad = false) {
            // Spesialhåndtering for kafé
            if (siteId === 'kafe') {
                const kafeBg = site.querySelector('.kafe-hero__bg');
                const kafeContent = site.querySelector('.kafe-hero__content');
                const kafeCtas = site.querySelector('.kafe-hero__ctas');

                // Bakgrunn fader inn først
                if (kafeBg) {
                    kafeBg.classList.add('animate-in');
                    await this.delay(300);
                }

                // Hero-innhold glir inn
                if (kafeContent) {
                    kafeContent.classList.add('animate-in');
                    await this.delay(400);
                }

                // CTAs popper inn
                if (kafeCtas) {
                    kafeCtas.classList.add('animate-in');
                }

                return;
            }

            // Spesialhåndtering for electrician
            if (siteId === 'elektriker') {
                const elecContent = site.querySelector('.elec-hero__content');
                const elecCtas = site.querySelector('.elec-hero__ctas');
                const elecVisual = site.querySelector('.elec-hero__visual');

                // Hero-innhold glir inn
                if (elecContent) {
                    elecContent.classList.add('animate-in');
                    await this.delay(400);
                }

                // Visual glir inn
                if (elecVisual) {
                    elecVisual.classList.add('animate-in');
                    await this.delay(300);
                }

                // CTAs popper inn
                if (elecCtas) {
                    elecCtas.classList.add('animate-in');
                }

                return;
            }

            // Spesialhåndtering for salon (frisør)
            if (siteId === 'frisor') {
                const salonHero = site.querySelector('.salon-hero');
                const salonCta = site.querySelector('.salon-hero__cta');
                const salonImage = site.querySelector('.salon-hero__image');

                // Hero-innhold glir inn
                if (salonHero) {
                    salonHero.classList.add('animate-in');
                    await this.delay(600);
                }

                // CTA popper inn
                if (salonCta) {
                    salonCta.classList.add('animate-in');
                }

                // Bilde fader inn
                if (salonImage) {
                    salonImage.classList.add('animate-in');
                }

                return;
            }

            // Spesialhåndtering for Nordisk Malerservice
            if (siteId === 'nms') {
                const nmsBg = site.querySelector('.nms-hero__bg');
                const nmsContent = site.querySelector('.nms-hero__content');
                const nmsCtas = site.querySelector('.nms-hero__ctas');

                // Bakgrunn fader inn først
                if (nmsBg) {
                    nmsBg.classList.add('animate-in');
                    await this.delay(300);
                }

                // Hero-innhold glir inn
                if (nmsContent) {
                    nmsContent.classList.add('animate-in');
                    await this.delay(400);
                }

                // CTAs popper inn
                if (nmsCtas) {
                    nmsCtas.classList.add('animate-in');
                }

                return;
            }

            // Spesialhåndtering for Nordic Pure (Omega-3)
            if (siteId === 'nv') {
                const npContent = site.querySelector('.np-hero__content');
                const npCtas = site.querySelector('.np-hero__ctas');
                const npProduct = site.querySelector('.np-hero__product');
                const npHeadline = site.querySelector('.np-hero__headline');
                const npSubtext = site.querySelector('.np-hero__subtext');

                // Raskere timing for første innlasting
                const contentDelay = isFirstLoad ? 150 : 400;
                const productDelay = isFirstLoad ? 100 : 300;
                const typeSpeed = isFirstLoad ? 25 : 35;

                // Hero-innhold glir inn
                if (npContent) {
                    npContent.classList.add('animate-in');
                }

                // Start typewriter for headline og subtext samtidig (parallelt)
                if (npHeadline && npSubtext) {
                    this.typeNordicContent(npHeadline, npSubtext, typeSpeed);
                }

                await this.delay(contentDelay);

                // Produkt glir inn
                if (npProduct) {
                    npProduct.classList.add('animate-in');
                    await this.delay(productDelay);
                }

                // CTAs popper inn
                if (npCtas) {
                    npCtas.classList.add('animate-in');
                }

                return;
            }

            // Felles elementer for andre sites
            const overline = site.querySelector('.mock-overline');
            const headline = site.querySelector('.mock-headline');
            const subline = site.querySelector('.mock-subline');
            const cta = site.querySelector('.mock-cta');
            const image = site.querySelector('.mock-hero__image');

            // Overline (hvis finnes)
            if (overline) {
                overline.classList.add('animate-in');
                await this.delay(350);
            }

            // Headline
            if (headline) {
                headline.classList.add('animate-in');
                await this.delay(450);
            }

            // Subline
            if (subline) {
                subline.classList.add('animate-in');
                await this.delay(450);
            }

            // CTA
            if (cta) {
                cta.classList.add('animate-in');
                await this.delay(450);
            }

            // Bilde (hvis finnes)
            if (image) {
                image.classList.add('animate-in');
            }

            // Site-spesifikke elementer
            if (siteId === 'handverker') {
                const projects = site.querySelectorAll('.mock-project');
                projects.forEach(proj => proj.classList.add('animate-in'));
            }
        }

        removeAnimations(site) {
            const animatedElements = site.querySelectorAll('.animate-in');
            animatedElements.forEach(el => el.classList.remove('animate-in'));
        }

        typeText(element, text, speed) {
            return new Promise(resolve => {
                let i = 0;
                element.textContent = '';

                const type = () => {
                    if (i < text.length) {
                        element.textContent += text.charAt(i);
                        i++;
                        setTimeout(type, speed);
                    } else {
                        resolve();
                    }
                };

                type();
            });
        }

        // Typewriter for Nordic Pure - headline og subtext samtidig
        // Bruker transparent tekst som "avsløres" for å unngå layout-shift
        typeNordicContent(headline, subtext, speed) {
            const line1 = 'Ren velvære fra';
            const line2 = 'den grønne natur.';
            const subtextContent = 'Vår prisvinnende Omega-3 er utviklet med tanke på fremtiden. Mer energi, bedre fokus og et sterkere hjerte – helt naturlig.';

            // Wrap hver karakter i span for å kunne avsløre dem individuelt
            // Bruker vanlig mellomrom (ikke &nbsp;) så teksten kan wrappe normalt
            const wrapChars = (text, className) => {
                return text.split('').map(char =>
                    `<span class="${className}" style="color: transparent;">${char}</span>`
                ).join('');
            };

            // Sett opp headline med wrappede karakterer
            headline.innerHTML = wrapChars(line1, 'np-char') + '<br><span class="np-hero__headline-accent">' + wrapChars(line2, 'np-char') + '</span>';

            // Sett opp subtext med wrappede karakterer
            subtext.innerHTML = wrapChars(subtextContent, 'np-subchar');

            const headlineChars = headline.querySelectorAll('.np-char');
            const subtextChars = subtext.querySelectorAll('.np-subchar');

            let headlineIndex = 0;
            let subtextIndex = 0;

            const revealHeadline = () => {
                if (headlineIndex < headlineChars.length) {
                    headlineChars[headlineIndex].style.color = '';
                    headlineIndex++;
                    setTimeout(revealHeadline, speed);
                }
            };

            const revealSubtext = () => {
                if (subtextIndex < subtextChars.length) {
                    subtextChars[subtextIndex].style.color = '';
                    subtextIndex++;
                    setTimeout(revealSubtext, speed - 10);
                }
            };

            // Start begge samtidig
            revealHeadline();
            revealSubtext();
        }

        delay(ms) {
            return new Promise(resolve => setTimeout(resolve, ms));
        }
    }

    // Initialiser mockup-animasjonen
    if (document.getElementById('mockup-content')) {
        new MockupAnimator();
    }

    // ============================================
    // Mockup Tilt Effect - Følger musepekeren over hele hero
    // ============================================

    const heroSection = document.querySelector('.hero');
    const mockupWrapper = document.querySelector('.hero-mockup-wrapper');
    const mockupElement = document.querySelector('.hero-mockup');

    if (heroSection && mockupWrapper && mockupElement) {
        // Sett opp perspektiv på wrapper
        mockupWrapper.style.perspective = '1000px';
        mockupElement.style.transition = 'transform 0.2s ease-out';
        mockupElement.style.transformStyle = 'preserve-3d';

        heroSection.addEventListener('mousemove', (e) => {
            const rect = mockupWrapper.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            // Beregn avstand fra mockup-senter
            const mouseX = (e.clientX - centerX) / (window.innerWidth / 2);
            const mouseY = (e.clientY - centerY) / (window.innerHeight / 2);

            // Subtil tilt (maks 4 grader)
            const tiltX = mouseY * -4;
            const tiltY = mouseX * 4;

            mockupElement.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
        });

        heroSection.addEventListener('mouseleave', () => {
            mockupElement.style.transform = 'rotateX(0deg) rotateY(0deg)';
        });
    }

    // ============================================
    // Parallax Effect for Waves Background
    // ============================================

    const parallaxElements = document.querySelectorAll('[data-parallax]');

    if (parallaxElements.length > 0) {
        window.addEventListener('scroll', () => {
            const scrollY = window.pageYOffset;

            parallaxElements.forEach(el => {
                const speed = parseFloat(el.dataset.parallax) || 0.3;
                const section = el.closest('section');

                if (section) {
                    const sectionTop = section.offsetTop;
                    const sectionHeight = section.offsetHeight;
                    const viewportHeight = window.innerHeight;

                    // Kun animer når seksjonen er synlig
                    if (scrollY + viewportHeight > sectionTop && scrollY < sectionTop + sectionHeight) {
                        const relativeScroll = scrollY - sectionTop + viewportHeight;
                        const offset = relativeScroll * speed * 0.15;
                        el.style.transform = `translateY(${offset}px)`;
                    }
                }
            });
        }, { passive: true });
    }
});
