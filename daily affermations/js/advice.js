// Array of advice objects
const adviceCards = [
  {
    title: "Embrace Self-Love",
    img: "img/self-love.png",
    text: "Treat yourself with kindness and patience every day. Take time to listen to your needs and nurture your soul."
  },
  {
    title: "Trust the Journey",
    img: "img/journey.png",
    text: "Life unfolds in its own perfect timing. Embrace uncertainty and stay open to possibilities."
  },
  {
    title: "Cultivate Positivity",
    img: "img/positivity.png",
    text: "Your thoughts shape your reality; choose them wisely. Focus on gratitude and optimism every day."
  },
  {
    title: "Stay Curious",
    img: "img/curious.png",
    text: "Never stop asking questions and exploring new ideas. Curiosity keeps the mind fresh and open to growth."
  },
  {
    title: "Practice Mindfulness",
    img: "img/mindfull.png",
    text: "Be present in every moment. Mindfulness helps reduce stress and enhances clarity and joy in life."
  },
  {
    title: "Give Without Expectation",
    img: "img/give.png",
    text: "Acts of kindness and generosity not only help others but also nourish your own heart."
  }
];

// Select the container where cards will appear
const container = document.getElementById("adviceContainer");

// Loop through adviceCards array and create HTML for each card
adviceCards.forEach((advice, index) => {
  container.innerHTML += `
    <div class="col-md-4" data-aos="fade-up" data-aos-delay="${index * 100}">
      <div class="card h-100 shadow-sm">
        <!-- Image wrapped in Lightbox2 link -->
        <a href="${advice.img}" data-lightbox="advice-gallery" data-title="${advice.title}">
          <img src="${advice.img}" class="card-img-top" alt="${advice.title}" />
        </a>
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${advice.title}</h5>
          <p class="card-text">${advice.text.substring(0, 60)}...</p>
          <button type="button" class="btn btn-primary mt-auto" data-bs-toggle="modal" data-bs-target="#adviceModal${index}">
            Read More
          </button>
        </div>
      </div>
    </div>

    <!-- Modal for Read More -->
    <div class="modal fade" id="adviceModal${index}" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content p-4">
          <div class="modal-header border-0">
            <h5 class="modal-title">${advice.title}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">${advice.text}</div>
        </div>
      </div>
    </div>
  `;
});
