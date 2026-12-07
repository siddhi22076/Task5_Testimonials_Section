
const cards = document.getElementById("testimonialCards");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const dotsContainer = document.getElementById("dots");

const allCards = document.querySelectorAll(".card");

let currentIndex = 0;

function getVisibleCards() {
    if (window.innerWidth <= 550) {
        return 1;
    } else if (window.innerWidth <= 850) {
        return 2;
    } else {
        return 3;
    }
}

function updateSlider() {
    const visibleCards = getVisibleCards();
    const maxIndex = allCards.length - visibleCards;

    if (currentIndex > maxIndex) {
        currentIndex = maxIndex;
    }

    const cardWidth = allCards[0].offsetWidth;
    const gap = 25;

    cards.style.transform =
        `translateX(-${currentIndex * (cardWidth + gap)}px)`;

    document.querySelectorAll(".dot").forEach((dot, index) => {
        dot.classList.toggle("active", index === currentIndex);
    });
}

function createDots() {
    dotsContainer.innerHTML = "";

    const totalDots = allCards.length - getVisibleCards() + 1;

    for (let i = 0; i < totalDots; i++) {
        const dot = document.createElement("span");

        dot.classList.add("dot");

        if (i === currentIndex) {
            dot.classList.add("active");
        }

        dot.addEventListener("click", () => {
            currentIndex = i;
            updateSlider();
        });

        dotsContainer.appendChild(dot);
    }
}

nextBtn.addEventListener("click", () => {
    const maxIndex = allCards.length - getVisibleCards();

    if (currentIndex < maxIndex) {
        currentIndex++;
    } else {
        currentIndex = 0;
    }

    updateSlider();
});

prevBtn.addEventListener("click", () => {
    const maxIndex = allCards.length - getVisibleCards();

    if (currentIndex > 0) {
        currentIndex--;
    } else {
        currentIndex = maxIndex;
    }

    updateSlider();
});

window.addEventListener("resize", () => {
    currentIndex = 0;
    createDots();
    updateSlider();
});

createDots();
updateSlider();
