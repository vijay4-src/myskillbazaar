/*
    LEEFLECK AI - CORE SYSTEM SCRIPT
    Version: 1.0
    Description: Handles global UI interactions and scroll states.
*/

document.addEventListener('DOMContentLoaded', () => {
    
    // System Initialization Log
    console.log("%c [SYSTEM] LEEFLECK AI INTERFACE LOADED ", "background: #00f3ff; color: #000; padding: 4px; font-weight: bold;");

    /* SCROLL OBSERVER 
       Changes navbar transparency/blur based on scroll position
    */
    const header = document.getElementById('main-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /*
       MOBILE MENU TOGGLE
    */
    const mobileToggle = document.querySelector('.mobile-toggle');
    // Note: In Step 2 we will build the full mobile overlay. 
    // For now, we log the interaction.
    if(mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            console.log("[INPUT] Mobile menu toggle requested");
            // Placeholder for Overlay Logic
            alert("Mobile Menu System initializing in Step 2...");
        });
    }

    /*
       BUTTON HOVER MAGNETIC EFFECT (Optional Polish)
       Adds a slight 'tech' feel to buttons
    */
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            // Use CSS variables to pass cursor position for glow effects if needed later
            btn.style.setProperty('--x', x + 'px');
            btn.style.setProperty('--y', y + 'px');
        });
    });

});

/* CONTACT FORM HANDLER (Simulation)
       Simulates sending data to a server
    */
    const contactForm = document.getElementById('contactForm');
    
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerHTML;
            
            // Simulation State
            btn.innerHTML = 'TRANSMITTING...';
            btn.style.opacity = '0.7';
            btn.style.cursor = 'wait';
            
            setTimeout(() => {
                alert(">> TRANSMISSION RECEIVED.\n\nmyskillbazaar System has logged your request. Our agents will respond shortly.");
                contactForm.reset();
                btn.innerHTML = originalText;
                btn.style.opacity = '1';
                btn.style.cursor = 'pointer';
            }, 2000);
        });
    }

    /* JS ke end mein ye add karo */

// Handler for Contact Page Form specifically
const contactPageForm = document.getElementById('contactFormPage');

if(contactPageForm) {
    contactPageForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const btn = contactPageForm.querySelector('button');
        const originalText = btn.innerHTML;
        
        // Terminal Style Loading
        btn.innerHTML = 'ESTABLISHING UPLINK...';
        btn.style.opacity = '0.7';
        
        setTimeout(() => {
            alert(">> TRANSMISSION SUCCESSFUL.\n\nMessage packet delivered to Node-IN (Mumbai).");
            contactPageForm.reset();
            btn.innerHTML = originalText;
            btn.style.opacity = '1';
        }, 2000);
    });
}
/* --- PDF Modal Logic --- */

// Modal aur Iframe ko select karo
const modal = document.getElementById("pdfModal");
const pdfFrame = document.getElementById("pdfFrame");

// Function to Open Modal
function openPdfModal(pdfPath) {
    if (!pdfPath) {
        alert("PDF file not found!");
        return;
    }
    // PDF ka path set karo
    pdfFrame.src = pdfPath;
    // Modal dikhao
    modal.style.display = "block";
    // Body scroll band kar do taaki peeche ka page na hile
    document.body.style.overflow = "hidden";
}

// Function to Close Modal
function closePdfModal() {
    modal.style.display = "none";
    pdfFrame.src = ""; // Source hata do taaki next time refresh ho
    document.body.style.overflow = "auto"; // Scroll wapas chalu karo
}

// Window ke bahar click karne par bhi band ho jaye
window.onclick = function(event) {
    if (event.target == modal) {
        closePdfModal();
    }
}