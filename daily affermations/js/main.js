// RANDOM AFFIRMATION MODAL

// Array of affirmations
const affirmations = [
    "I release what no longer serves me and make space for what nourishes my soul.",
    "My worth is not measured by my productivity, but by the love I carry within.",
    "I honor the seasons of my life, knowing that rest is as sacred as growth.",
    "I am allowed to take up space, to speak my truth, and to be fully seen.",
    "Even in uncertainty, I trust the path is unfolding exactly as it should.",
    "I offer myself the compassion I so freely give to others.",
    "My heart is a safe home for my dreams and my healing.",
    "I forgive myself for the times I did not know better.",
    "I am rooted like the trees, yet open like the sky.",
    "Every challenge I have faced has carved a deeper well of strength within me.",
    "I am more than my mistakes — I am the lessons and the growth they brought.",
    "My voice matters, even when it trembles.",
    "I am learning to see beauty in the pauses, not just the progress.",
    "The love I seek outside already lives within me.",
    "I choose peace over perfection."
];

// DOM fully loaded before running JS
document.addEventListener("DOMContentLoaded", function() {
    
    // RANDOM AFFIRMATION BUTTON
    
    const btn = document.getElementById("getAffirmationBtn"); // Get button element
    const modalText = document.getElementById("affirmationText"); // Get modal text element

    // When button is clicked
    btn.addEventListener("click", function() {
        // Pick a random index from the array
        const randomIndex = Math.floor(Math.random() * affirmations.length);
        // Get the affirmation
        const affirmation = affirmations[randomIndex];
        // Put the affirmation text inside the modal
        modalText.textContent = affirmation;
        // Create a new Bootstrap modal instance
        const myModal = new bootstrap.Modal(document.getElementById('affirmationModal'));
        // Show the modal
        myModal.show();
    });

    // FEATURED QUOTES SLIDER SLICK

    // Array of slider quotes with author names and images
    const sliderQuotes = [
        { text: "You are not a drop in the ocean. You are the entire ocean in a drop.", 
            author: "Rebecca", 
            image: "img/sliderebecca.png" },
        { text: "Do not feel lonely, the entire universe is inside you.", 
            author: "Ashly", 
            image: "img/slidethomas.png" },
        { text: "There is a crack in everything, that's how the light gets in.", 
            author: "Leonardo", 
            image: "img/sliderebecca.png" },
        { text: "The wound is the place where the Light enters you.", 
            author: "Thomas", 
            image: "img/slidethomas.png" }
    ];

    // Loop through the quotes array and create slide elements
    sliderQuotes.forEach(quote => {
        // Append each slide to the .slider container
        $('.slider').append(`
            <div class="slide" style="background-image: url('${quote.image}');">
                <div class="overlay"></div> <!-- dark overlay for text readability -->
                <div class="quote-text text-center">
                    <p>"${quote.text}"</p>
                    <p class="quote-author">— ${quote.author}</p>
                </div>
            </div>
        `);
    });

    // Initialize Slick slider
    $('.slider').slick({
        dots: true,           // show little navigation dots
        arrows: true,         // show next/prev arrows
        autoplay: true,       // slides change automatically
        autoplaySpeed: 2000,  // 2 seconds per slide
        fade: true,           // fade effect instead of slide
        adaptiveHeight: true  // slider height adjusts to content
    });

});
