// Main JavaScript file for HealthCare Plus website
// Handles all interactive functionality including navigation, forms, and animations

document.addEventListener('DOMContentLoaded', function() {
    // Initialize mobile navigation functionality
    initializeMobileNavigation();
    
    // Initialize form handlers for different pages
    initializeFormHandlers();
    
    // Initialize scroll animations
    initializeScrollAnimations();
});

/**
 * Sets up mobile navigation hamburger menu functionality
 */
function initializeMobileNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });
}

/**
 * Initializes form submission handlers for BMI calculator, appointment, and contact forms
 */
function initializeFormHandlers() {
    const bmiForm = document.getElementById('bmiForm');
    if (bmiForm) {
        bmiForm.addEventListener('submit', function(e) {
            e.preventDefault();
            processBMICalculation();
        });
    }

    const appointmentForm = document.getElementById('appointmentForm');
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            processAppointmentSubmission();
        });
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            processContactSubmission();
        });
    }
}

/**
 * Sets up intersection observer for scroll animations
 */
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Apply fade-in animation to various elements
    const fadeElements = document.querySelectorAll('.service-card, .hours-item, .service-item, .value-item, .doctor-card');
    fadeElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

/**
 * Calculates BMI based on user input and displays results
 */
function processBMICalculation() {
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);

    // Simple calculation without validation
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    const bmiRounded = bmi.toFixed(1);

    let category, description, categoryClass;

    // Determine BMI category and provide appropriate feedback
    if (bmi < 18.5) {
        category = 'Underweight';
        description = 'You may need to gain some weight. Consider consulting with a healthcare provider.';
        categoryClass = 'underweight';
    } else if (bmi >= 18.5 && bmi < 25) {
        category = 'Normal Weight';
        description = 'Your weight is within the healthy range. Keep maintaining a balanced diet and regular exercise.';
        categoryClass = 'normal';
    } else if (bmi >= 25 && bmi < 30) {
        category = 'Overweight';
        description = 'You may need to lose some weight. Consider lifestyle changes and consult with a healthcare provider.';
        categoryClass = 'overweight';
    } else {
        category = 'Obese';
        description = 'It is recommended to consult with a healthcare provider for weight management strategies.';
        categoryClass = 'obese';
    }

    // Update the result display
    const resultContainer = document.getElementById('resultContainer');
    const bmiValue = document.getElementById('bmiValue');
    const bmiCategory = document.getElementById('bmiCategory');
    const bmiDescription = document.getElementById('bmiDescription');

    bmiValue.textContent = bmiRounded;
    bmiCategory.textContent = category;
    bmiDescription.textContent = description;

    bmiCategory.className = 'bmi-category ' + categoryClass;
    resultContainer.style.display = 'block';

    // Smooth scroll to results
    resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/**
 * Handles appointment form submission and shows success message
 */
function processAppointmentSubmission() {
    const formData = new FormData(document.getElementById('appointmentForm'));
    const data = Object.fromEntries(formData);

    // Show success message
    showMessage('Thank you for your appointment request! We will contact you soon to confirm your appointment.', 'success');
    
    // Reset form
    document.getElementById('appointmentForm').reset();
}

/**
 * Handles contact form submission and shows success message
 */
function processContactSubmission() {
    const formData = new FormData(document.getElementById('contactForm'));
    const data = Object.fromEntries(formData);

    // Show success message
    showMessage('Thank you for your message! We will get back to you soon.', 'success');
    
    // Reset form
    document.getElementById('contactForm').reset();
}

/**
 * Shows a message on screen
 * @param {string} message - Message to display
 * @param {string} type - Type of message (success, error, info)
 */
function showMessage(message, type = 'info') {
    // Remove existing message if any
    const existingMessage = document.querySelector('.message-popup');
    if (existingMessage) {
        existingMessage.remove();
    }

    // Create message element
    const messageElement = document.createElement('div');
    messageElement.className = `message-popup message-${type}`;
    messageElement.innerHTML = `
        <div class="message-content">
            <span class="message-text">${message}</span>
            <button class="message-close" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;

    // Add styles
    messageElement.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
    `;

    messageElement.querySelector('.message-content').style.cssText = `
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
    `;

    messageElement.querySelector('.message-close').style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        line-height: 1;
    `;

    // Add to page
    document.body.appendChild(messageElement);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (messageElement.parentElement) {
            messageElement.remove();
        }
    }, 5000);
}

/**
 * Handles parallax scrolling effect for hero section
 */
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hero');
    
    if (parallax) {
        const speed = scrolled * 0.5;
        parallax.style.transform = `translateY(${speed}px)`;
    }
});

/**
 * Handles responsive navigation behavior on window resize
 */
window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        document.querySelector('.nav-links').classList.remove('active');
    }
});
