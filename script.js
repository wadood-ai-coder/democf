document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const contactForm = document.getElementById('contactForm');
    const adminBtn = document.getElementById('adminBtn');
    const adminModal = document.getElementById('adminModal');
    const adminLoginForm = document.getElementById('adminLoginForm');
    const closeModal = document.querySelector('.close');
    const formMessage = document.getElementById('formMessage');
    const adminMessage = document.getElementById('adminMessage');
    
    // Open admin modal
    adminBtn.addEventListener('click', function() {
        adminModal.style.display = 'flex';
    });
    
    // Close admin modal
    closeModal.addEventListener('click', function() {
        adminModal.style.display = 'none';
        resetForm(adminLoginForm);
        hideMessage(adminMessage);
    });
    
    // Close modal if clicked outside
    window.addEventListener('click', function(event) {
        if (event.target === adminModal) {
            adminModal.style.display = 'none';
            resetForm(adminLoginForm);
            hideMessage(adminMessage);
        }
    });
    
   // Contact form submission
contactForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    const submitBtn = contactForm.querySelector('.submit-btn');
    showLoading(submitBtn);

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;

    try {
        const res = await fetch("http://localhost:5000/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, phone, message })
        });

        const data = await res.json();
        hideLoading(submitBtn);

        if (data.success) {
            showMessage(formMessage, data.message, 'success');
            contactForm.reset();
        } else {
            showMessage(formMessage, data.message, 'error');
        }
    } catch (err) {
        hideLoading(submitBtn);
        showMessage(formMessage, "Server error. Try again later.", 'error');
    }


        
        // Simulate form submission
        setTimeout(() => {
            hideLoading(submitBtn);
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const message = document.getElementById('message').value;
            
            // In a real application, you would send this data to a server
            console.log('Form submission:', { name, email, phone, message });
            
            // Show success message
            showMessage(formMessage, 'Message sent successfully! We will get back to you soon.', 'success');
            
            // Reset form
            contactForm.reset();
        }, 1500);
    });
    
    // Admin login form submission
    adminLoginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const submitBtn = adminLoginForm.querySelector('.submit-btn');
        showLoading(submitBtn);
        
        // Get admin credentials
        const email = document.getElementById('adminEmail').value;
        const password = document.getElementById('adminPassword').value;
        
        // Simulate authentication
        setTimeout(() => {
            hideLoading(submitBtn);
            
            // Simple validation (in a real app, this would be done on the server)
            if (email && password) {
                showMessage(adminMessage, 'Login successful! Redirecting to admin dashboard...', 'success');
                
                // Redirect to admin dashboard after a delay
                setTimeout(() => {
                    window.location.href = 'admin-dashboard.html';
                }, 1500);
            } else {
                showMessage(adminMessage, 'Please enter valid credentials.', 'error');
            }
        }, 1500);
    });
    
    // Helper functions
    function showLoading(button) {
        button.classList.add('sending');
        button.disabled = true;
    }
    
    function hideLoading(button) {
        button.classList.remove('sending');
        button.disabled = false;
    }
    
    function showMessage(element, text, type) {
        element.textContent = text;
        element.classList.add('show', type);
        
        // Auto hide after 5 seconds
        setTimeout(() => {
            hideMessage(element);
        }, 5000);
    }
    
    function hideMessage(element) {
        element.classList.remove('show', 'success', 'error');
    }
    
    function resetForm(form) {
        form.reset();
    }
});