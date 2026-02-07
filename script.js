// ===== Mobile Navigation Toggle =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== Active Navigation Link on Scroll =====
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ===== Menu Filter Functionality =====
const categoryButtons = document.querySelectorAll('.category-btn');
const menuCards = document.querySelectorAll('.menu-card');

categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const category = button.getAttribute('data-category');
        
        menuCards.forEach(card => {
            if (category === 'all' || card.getAttribute('data-category') === category) {
                card.style.display = 'block';
                // Add animation
                card.style.animation = 'fadeInUp 0.5s ease';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// ===== Contact Form Submission =====
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;
    
    // Here you would typically send the form data to a server
    // For now, we'll just show an alert
    alert(`Thank you ${name}! Your message has been received. We'll get back to you soon.`);
    
    // Reset form
    contactForm.reset();
});

// ===== Smooth Scroll for All Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== Scroll Reveal Animation =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections and cards
document.querySelectorAll('section, .menu-card, .gallery-item, .testimonial-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===== Gallery Image Modal (Optional Enhancement) =====
const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const imgSrc = item.querySelector('img').src;
        // You can implement a modal/lightbox here
        console.log('Gallery image clicked:', imgSrc);
    });
});

// ===== Loading Animation =====
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});


// ===== Seller Form Submission =====
const sellerForm = document.getElementById('sellerForm');

if (sellerForm) {
    console.log('Seller form found!'); // Debug message
    
    sellerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        console.log('Form submitted!'); // Debug message
        
        const name = document.getElementById('sellerName').value;
        const phone = document.getElementById('sellerPhone').value;
        const address = document.getElementById('sellerAddress').value;
        const coffeeType = document.getElementById('coffeeType').value;
        const quantity = document.getElementById('quantity').value;
        const price = document.getElementById('sellerPrice').value;
        const details = document.getElementById('additionalDetails').value;
        
        console.log('Form data:', { name, phone, address, coffeeType, quantity, price }); // Debug
        
        // Create submission object
        const submission = {
            timestamp: new Date().toLocaleString('en-GB', { 
                day: '2-digit', 
                month: '2-digit', 
                year: 'numeric', 
                hour: '2-digit', 
                minute: '2-digit' 
            }),
            name: name,
            phone: phone,
            address: address,
            coffeeType: coffeeType,
            quantity: quantity,
            price: price,
            details: details
        };
        
        console.log('Submission object:', submission); // Debug
        
        // Save to localStorage
        const submissions = JSON.parse(localStorage.getItem('sellerSubmissions') || '[]');
        console.log('Existing submissions:', submissions.length); // Debug
        
        submissions.push(submission);
        localStorage.setItem('sellerSubmissions', JSON.stringify(submissions));
        
        console.log('Saved! Total submissions:', submissions.length); // Debug
        
        // Create WhatsApp message
        const message = `Hello! I want to sell coffee to H-Coffee.

*Seller Details:*
Name: ${name}
Phone: ${phone}
Address: ${address}

*Coffee Details:*
Type: ${coffeeType}
Quantity: ${quantity} kg
Price: Rs. ${price} per kg

*Additional Details:*
${details || 'N/A'}

Please contact me to discuss further.`;
        
        // Encode message for WhatsApp
        const encodedMessage = encodeURIComponent(message);
        const whatsappURL = `https://wa.me/9779841083883?text=${encodedMessage}`;
        
        // Open WhatsApp
        window.open(whatsappURL, '_blank');
        
        // Show success message
        alert('धन्यवाद! तपाईंको जानकारी सफलतापूर्वक पठाइयो र सेभ भयो। हामी चाँडै सम्पर्क गर्नेछौं।\n\nThank you! Your information has been successfully submitted and saved. We will contact you soon.');
        
        // Reset form
        sellerForm.reset();
    });
} else {
    console.log('Seller form NOT found!'); // Debug message
}
