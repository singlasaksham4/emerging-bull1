// List of your logos
const logos = ["logo1.png", "logo2.jpg", "logo3.jpg", "logo4.jpg", "logo5.jpg"];

let index = 0;
const logoImg = document.getElementById("logo-img");

// Change logo every 2 seconds
setInterval(() => {
    logoImg.style.opacity = 0;
    setTimeout(() => {
        index = (index + 1) % logos.length;
        logoImg.src = logos[index];
        logoImg.style.opacity = 1;
    }, 500); // Corresponds to the transition duration
}, 2000);
