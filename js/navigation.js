// Smooth Scroll for Navigation Links
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault(); // Prevent default jump
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Next / Prev Section Navigation
const sections = document.querySelectorAll('section');
let currentSectionIndex = 0;

function showSection(index) {
    if (index >= 0 && index < sections.length) {
        sections[index].scrollIntoView({ behavior: 'smooth' });
        currentSectionIndex = index;
    }
}

// Add keyboard arrow navigation
document.addEventListener('keydown', (e) => {
    if (e.key === "ArrowDown") {
        showSection(currentSectionIndex + 1);
    } else if (e.key === "ArrowUp") {
        showSection(currentSectionIndex - 1);
    }
});

// Optional: Add next/prev buttons dynamically
const nextBtn = document.createElement('button');
nextBtn.innerText = "Next ⬇";
nextBtn.classList.add("nav-btn");
nextBtn.style.position = "fixed";
nextBtn.style.right = "20px";
nextBtn.style.bottom = "20px";
document.body.appendChild(nextBtn);

nextBtn.addEventListener('click', () => {
    showSection(currentSectionIndex + 1);
});

const prevBtn = document.createElement('button');
prevBtn.innerText = "⬆ Prev";
prevBtn.classList.add("nav-btn");
prevBtn.style.position = "fixed";
prevBtn.style.right = "20px";
prevBtn.style.bottom = "60px";
document.body.appendChild(prevBtn);

prevBtn.addEventListener('click', () => {
    showSection(currentSectionIndex - 1);
});
