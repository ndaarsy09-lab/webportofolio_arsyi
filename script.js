
// FORM CONTACT
document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;

    alert("Terima kasih " + name + "! Pesan kamu berhasil disiapkan. 💗");

    this.reset();
});

// NAVBAR AUTO CLOSE DI MOBILE
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
const navMenu = document.getElementById("navbarNav");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        if (navMenu.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
        }
    });
});
