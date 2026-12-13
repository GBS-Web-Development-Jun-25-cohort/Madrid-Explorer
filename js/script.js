// Search and filter attractions

document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");
    const cards = document.querySelectorAll(".attraction-card");

    if (searchInput && categoryFilter) {

        function filterAttractions() {

            const searchText = searchInput.value.toLowerCase();
            const selectedCategory = categoryFilter.value;

            cards.forEach(function (card) {

                const text = card.textContent.toLowerCase();
                const category = card.querySelector(".category").textContent.trim();

                const matchesSearch = text.includes(searchText);

                const matchesCategory =
                    selectedCategory === "all" ||
                    category === selectedCategory;

                if (matchesSearch && matchesCategory) {
                    card.style.display = "";
                } else {
                    card.style.display = "none";
                }

            });
        }

        searchInput.addEventListener("input", filterAttractions);

        categoryFilter.addEventListener("change", filterAttractions);
    }
});
// Show and hide attraction details

document.addEventListener("DOMContentLoaded", function () {

    const detailsButtons =
        document.querySelectorAll(".details-button");

    detailsButtons.forEach(function (button) {

        button.setAttribute("aria-expanded", "false");

        button.addEventListener("click", function () {

            const card = button.closest(".attraction-card");
            const details = card.querySelector(".extra-details");

            if (details.hidden) {

                details.hidden = false;
                button.textContent = "Hide Details";
                button.setAttribute("aria-expanded", "true");

            } else {

                details.hidden = true;
                button.textContent = "View Details";
                button.setAttribute("aria-expanded", "false");

            }
        });
    });
});
// Add and remove favourite attractions

document.addEventListener("DOMContentLoaded", function () {

    let favourites = JSON.parse(
        localStorage.getItem("favourites")
    ) || [];

    const favouriteButtons =
        document.querySelectorAll(".favourite-button");

    // Save favourites in the browser

    function saveFavourites() {
        localStorage.setItem(
            "favourites", JSON.stringify(favourites)
        );
    }

    // Update the favourite buttons

    function updateButtons() {

        favouriteButtons.forEach(function (button) {

            const id = button.dataset.id;

            const isSaved = favourites.some(function (place) {
                return place.id === id;
            });

            if (isSaved) {
                button.textContent = "Remove from Favourites";
                button.classList.add("saved");
            } else {
                button.textContent = "Add to Favourites";
                button.classList.remove("saved");
            }
        });
    }

    // Add or remove an attraction

    favouriteButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const id = button.dataset.id;
            const card = button.closest(".attraction-card");

            const isSaved = favourites.some(function (place) {
                return place.id === id;
            });

            if (isSaved) {

                favourites = favourites.filter(function (place) {
                    return place.id !== id;
                });

            } else {

                const place = {
                    id: id,
                    name: card.querySelector("h2").textContent,
                    image: card.querySelector("img").getAttribute("src"),
                    alt: card.querySelector("img").alt,
                    category: card.querySelector(".category").textContent,
                    location: card.querySelector(".location").textContent
                };

                favourites.push(place);
            }

            saveFavourites();
            updateButtons();
        });
    });

    // Display saved attractions on My Places page

    const container = document.getElementById("favouritesContainer");
    const count = document.getElementById("favouritesCount");
    const emptyMessage = document.getElementById("emptyMessage");

    function displayFavourites() {

        if (!container) {
            return;
        }

        container.innerHTML = "";
        count.textContent = favourites.length;
        emptyMessage.hidden = favourites.length > 0;

        favourites.forEach(function (place) {

            const card = document.createElement("article");
            card.className = "attraction-card";

            card.innerHTML = `
                <img src="${place.image}" alt="${place.alt}">

                <div class="attraction-info">

                    <span class="category">${place.category}</span>

                    <h2>${place.name}</h2>

                    <p class="location">${place.location}</p>

                    <button class="remove-button" type="button">
                        Remove from Favourites
                    </button>

                </div>
            `;

            const removeButton = card.querySelector(".remove-button");

            removeButton.addEventListener("click", function () {

                favourites = favourites.filter(function (item) {
                    return item.id !== place.id;
                });

                saveFavourites();
                displayFavourites();
            });

            container.appendChild(card);
        });
    }

    updateButtons();
    displayFavourites();

});
// Contact form validation

document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const fullName = document.getElementById("fullName");
            const email = document.getElementById("email");
            const subject = document.getElementById("subject");
            const message = document.getElementById("message");
            const formMessage = document.getElementById("formMessage");

            formMessage.style.color = "red";

            if (fullName.value.trim() === "") {

                formMessage.textContent = "Please enter your full name.";
                fullName.focus();

            } else if (email.value.trim() === "" || !email.checkValidity()) {

                formMessage.textContent = "Please enter a valid email address.";
                email.focus();

            } else if (subject.value.trim() === "") {

                formMessage.textContent = "Please enter a subject.";
                subject.focus();

            } else if (message.value.trim() === "") {

                formMessage.textContent = "Please enter your message.";
                message.focus();

            } else {

                formMessage.style.color = "green";

                formMessage.textContent =
                    "Thank you! Your form has been completed successfully.";

                contactForm.reset();
            }
        });
    }
});
// Responsive hamburger menu

document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.textContent = isOpen ? "✕" : "☰";

        });
    }
});