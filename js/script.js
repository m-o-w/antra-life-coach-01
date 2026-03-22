document.addEventListener('DOMContentLoaded', () => {
    // Current Year for Footer
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // FAQ Accordion Logic
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            // Toggle active class on header
            header.classList.toggle('active');
            
            // Get content element
            const content = header.nextElementSibling;
            
            // Toggle max-height
            if (header.classList.contains('active')) {
                content.style.maxHeight = content.scrollHeight + "px";
            } else {
                content.style.maxHeight = null;
            }
        });
    });

    // Fetch and Apply Global Config (e.g., Payment Links)
    fetch('data/config.json')
        .then(response => response.json())
        .then(data => {
            if (data.paymentLink) {
                const paymentLinks = document.querySelectorAll('.checkout-link');
                paymentLinks.forEach(link => {
                    link.href = data.paymentLink;
                    // Optional: Open payment link in new tab if preferred
                    // link.target = "_blank";
                });
            }
        })
        .catch(error => console.error('Error loading config:', error));

    // Fetch and Render Dynamic Testimonials
    const testimonialsContainer = document.getElementById('testimonials-container');
    if (testimonialsContainer) {
        fetch('data/reviews.json')
            .then(response => response.json())
            .then(data => {
                testimonialsContainer.innerHTML = data.map(review => `
                    <div class="testimonial-card">
                        <p class="quote">"${review.quote}"</p>
                        <div class="author">
                            <img src="${review.avatar}" alt="${review.name}" class="avatar">
                            <div class="author-info">
                                <strong>${review.name}</strong>
                                <span>${review.role}</span>
                            </div>
                        </div>
                    </div>
                `).join('');
            })
            .catch(error => console.error('Error loading testimonials:', error));
    }

    // Artwork Marquee Clone for Infinite Scroll
    const artworkOriginal = document.getElementById('artwork-original');
    const artworkMarquee = document.getElementById('artwork-marquee');
    if (artworkOriginal && artworkMarquee) {
        const clone = artworkOriginal.cloneNode(true);
        clone.id = 'artwork-clone';
        clone.setAttribute('aria-hidden', 'true');
        artworkMarquee.appendChild(clone);
    }

    // Navbar Scroll Effect (Optional: adds shadow when scrolled)
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = 'var(--shadow-sm)';
            navbar.style.padding = 'var(--space-2) 0';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.padding = 'var(--space-3) 0';
        }
    });
});
