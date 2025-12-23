const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('header nav a');

// Typing Animation
new Typed("#typing", {
    strings: ["Frontend Developer", "Web Designer", "Creative Coder"],
    typeSpeed: 100,
    backSpeed: 60,
    loop: true
});

// Menu Toggle
menuIcon.onclick = () => {
    menuIcon.classList.toggle('fa-xmark');
    navbar.classList.toggle('active');
};

// Scroll Active Link & Close Menu
window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        }
    });

    // Close menu when scrolling
    menuIcon.classList.remove('fa-xmark');
    navbar.classList.remove('active');
};

// Form Handling
const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');

form.addEventListener('submit', function(e) {
    e.preventDefault();
    submitBtn.innerHTML = "Sending...";
    submitBtn.disabled = true;

    fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
    })
    .then(async (response) => {
        if (response.status == 200) {
            Swal.fire({ title: 'Thank You!', text: 'Your message has been sent.', icon: 'success', confirmButtonColor: '#00ffee' });
            form.reset();
        } else {
            Swal.fire({ title: 'Error!', text: 'Something went wrong.', icon: 'error' });
        }
    })
    .catch(() => {
        Swal.fire({ title: 'Error!', text: 'Please check your connection.', icon: 'error' });
    })
    .finally(() => {
        submitBtn.innerHTML = "Send Message";
        submitBtn.disabled = false;
    });
});