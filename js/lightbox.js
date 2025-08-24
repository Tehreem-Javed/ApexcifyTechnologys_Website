// Select all images with class "lightbox-item"
const lightboxItems = document.querySelectorAll('.lightbox-item');

// Create lightbox elements
const lightbox = document.createElement('div');
lightbox.id = 'lightbox';
document.body.appendChild(lightbox);

const img = document.createElement('img');
const closeBtn = document.createElement('span');
const nextBtn = document.createElement('span');
const prevBtn = document.createElement('span');

closeBtn.innerHTML = "&times;";
nextBtn.innerHTML = "&#10095;";
prevBtn.innerHTML = "&#10094;";

lightbox.appendChild(img);
lightbox.appendChild(closeBtn);
lightbox.appendChild(nextBtn);
lightbox.appendChild(prevBtn);

let currentIndex = 0;

// Show lightbox when clicking an image
lightboxItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        lightbox.style.display = 'flex';
        img.src = item.src;
        currentIndex = index;
    });
});

// Close button
closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

// Next button
nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % lightboxItems.length;
    img.src = lightboxItems[currentIndex].src;
});

// Prev button
prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + lightboxItems.length) % lightboxItems.length;
    img.src = lightboxItems[currentIndex].src;
});

// Close when clicking outside image
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.style.display = 'none';
    }
});
