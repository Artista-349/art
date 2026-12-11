
// DESTINATION FILTERING

const filterButtons = document.querySelectorAll(".filter-btn");

const destinationCards = document.querySelectorAll(".destination-card");

filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        // Remove active class from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Highlight selected button
        this.classList.add("active");

        // Get selected category
        const selectedCategory = this.dataset.filter;

        // Show or hide destination cards
        destinationCards.forEach(card => {

            if (
                selectedCategory === "all" ||
                card.dataset.category === selectedCategory
            ) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

});


// DESTINATION INFORMATION POPUP

const exploreButtons = document.querySelectorAll(".explore-btn");

const modal = document.getElementById("destination-modal");

const modalTitle = document.getElementById("modal-title");

const modalDescription = document.getElementById("modal-description");

const closeModal = document.getElementById("close-modal");

exploreButtons.forEach(button => {

    button.addEventListener("click", function() {

        modalTitle.textContent = this.dataset.title;

        modalDescription.textContent = this.dataset.description;

        modal.style.display = "flex";

    });

});

// Close popup
closeModal.addEventListener("click", function() {
    modal.style.display = "none";
});

// Close popup when clicking outside
modal.addEventListener("click", function(event) {

    if (event.target === modal) {
        modal.style.display = "none";
    }

});
// CLOSE POPUP USING ESCAPE KEY

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        modal.style.display = "none";
    }

});