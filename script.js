
// Select all sections and project cards
const elements = document.querySelectorAll(
    '.section, .project-card'
);

// Create observer
const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add('show');

        }

    });

}, {
    threshold: 0.15
});

// Observe all elements
elements.forEach((element) => {

    element.classList.add('hidden');

    observer.observe(element);

});

console.log("ANIME MOTION WEBSITE READY!");
