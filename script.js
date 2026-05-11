document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar Scroll Effect
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileBtn.querySelector('i').classList.remove('fa-times');
            mobileBtn.querySelector('i').classList.add('fa-bars');
        });
    });

    // 3. Scroll Reveal Animation using Intersection Observer
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                
                // If it's a counter, trigger counting animation
                const counter = entry.target.querySelector('.counter');
                if (counter && !counter.classList.contains('counted')) {
                    animateCounter(counter);
                    counter.classList.add('counted');
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // Counters for initial view
    const initialCounters = document.querySelectorAll('.stat-item:not(.reveal) .counter');
    initialCounters.forEach(counter => {
        animateCounter(counter);
        counter.classList.add('counted');
    });

    // 4. Counter Animation Function
    function animateCounter(counterElement) {
        const target = +counterElement.getAttribute('data-target');
        const duration = 2000; // ms
        const increment = target / (duration / 16); // 60fps
        
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counterElement.innerText = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counterElement.innerText = target;
            }
        };
        
        updateCounter();
    }

    // 5. Form Submit Prevent Default (for demonstration)
    const form = document.querySelector('.contact-form');
    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button');
            const originalText = btn.innerHTML;
            
            btn.innerHTML = 'Enviando... <i class="fas fa-spinner fa-spin"></i>';
            btn.style.opacity = '0.8';
            
            setTimeout(() => {
                btn.innerHTML = '¡Mensaje Enviado! <i class="fas fa-check"></i>';
                btn.classList.replace('btn-primary', 'btn-outline');
                form.reset();
                
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.classList.replace('btn-outline', 'btn-primary');
                    btn.style.opacity = '1';
                }, 3000);
            }, 1500);
        });
    }

    // 6. Catalog Tabs Logic (for productos.html)
    const catalogNavItems = document.querySelectorAll('.pills-nav li');
    const catalogCategories = document.querySelectorAll('.catalog-category');

    if (catalogNavItems.length > 0) {
        catalogNavItems.forEach(item => {
            item.addEventListener('click', () => {
                const targetId = item.getAttribute('data-target');
                
                // Remove active class from all tabs and categories
                catalogNavItems.forEach(nav => nav.classList.remove('active'));
                catalogCategories.forEach(cat => {
                    cat.classList.remove('active');
                    
                    // Reset animations for cards inside
                    const cards = cat.querySelectorAll('.product-card.reveal');
                    cards.forEach(card => card.classList.remove('active'));
                });

                // Add active class to clicked tab and target category
                item.classList.add('active');
                const targetEl = document.getElementById(targetId);
                
                if(targetEl) {
                    targetEl.classList.add('active');
                    // Stagger animate cards
                    const cards = targetEl.querySelectorAll('.product-card.reveal');
                    cards.forEach((card, index) => {
                        setTimeout(() => {
                            card.classList.add('active');
                        }, index * 100); // 100ms delay between each card
                    });
                }
            });
        });
    }

    // 7. Modal Logic for Fichas Técnicas
    const modalOverlay = document.getElementById('fichaModal');
    const btnCloseModal = document.getElementById('closeModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    const modalIcon = document.getElementById('modalIcon');
    const btnFichas = document.querySelectorAll('.btn-ficha');

    if (modalOverlay) {
        // Open Modal
        btnFichas.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const card = btn.closest('.product-card');
                
                // Get data from card
                const title = card.querySelector('h3').innerText;
                const iconHtml = card.querySelector('.product-icon').innerHTML;
                const contentDiv = card.querySelector('.product-ficha-content');
                
                // Check if content exists
                if(contentDiv) {
                    modalTitle.innerText = title;
                    modalIcon.innerHTML = iconHtml;
                    modalBody.innerHTML = contentDiv.innerHTML;
                    
                    // Show modal
                    modalOverlay.classList.add('active');
                } else {
                    // Fallback for products without ficha yet
                    alert("La ficha técnica de " + title + " estará disponible pronto.");
                }
            });
        });

        // Close Modal
        btnCloseModal.addEventListener('click', () => {
            modalOverlay.classList.remove('active');
        });

        // Close on outside click
        modalOverlay.addEventListener('click', (e) => {
            if(e.target === modalOverlay) {
                modalOverlay.classList.remove('active');
            }
        });
        
        // Close on ESC key
        document.addEventListener('keydown', (e) => {
            if(e.key === 'Escape' && modalOverlay.classList.contains('active')) {
                modalOverlay.classList.remove('active');
            }
        });
    }
});
