

document.addEventListener("DOMContentLoaded", function () {

    // HAMBURGER MENU
    const menuButton = document.querySelector("#line-btn");
    const navLinks = document.querySelector(".nav-links");
    const navRight = document.querySelector(".nav-right");

    if (menuButton && navLinks && navRight) {
        menuButton.addEventListener("click", function () {
            const isOpen = navLinks.classList.contains("show");

            navLinks.classList.toggle("show", !isOpen);
            navRight.classList.toggle("show", !isOpen);
            menuButton.setAttribute("aria-expanded", String(!isOpen));
        });

        document.querySelectorAll(".nav-links a, .nav-right a")
            .forEach(function (link) {
                link.addEventListener("click", function () {
                    navLinks.classList.remove("show");
                    navRight.classList.remove("show");
                    menuButton.setAttribute("aria-expanded", "false");
                });
            });
    }

    // CONTACT FORM
    const contactForm = document.querySelector("#contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();
            alert("Your message has been submitted successfully!");
            contactForm.reset();
        });
    }

    // VISITOR COUNTER
    const visitorElement = document.getElementById("visitorCount");

    if (visitorElement) {
        let visits = Number(localStorage.getItem("visitorCount")) || 0;
        visits++;

        localStorage.setItem("visitorCount", visits);
        visitorElement.textContent = visits;
    }

    // JSON LOADING FUNCTIONS

    function setText(parent, selector, value) {
        const element = parent ? parent.querySelector(selector) : null;

        if (element && value !== undefined && value !== null) {
            element.textContent = value;
        }
    }

    function setImage(parent, selector, imagePath, altText) {
        const image = parent ? parent.querySelector(selector) : null;

        if (image && imagePath) {
            image.setAttribute("src", imagePath);

            if (altText) {
                image.setAttribute("alt", altText);
            }
        }
    }

    function updateCards(selector, data, callback) {
        const cards = document.querySelectorAll(selector);

        if (!Array.isArray(data)) return;

        data.forEach(function (item, index) {
            const card = cards[index];

            if (card) {
                callback(card, item);
            }
        });
    }

    // LOAD ALL 7 JSON FILES
    async function loadWebsiteData() {
        try {
            const files = [
                "mountain.json",
                "history.json",
                "record.json",
                "hazards.json",
                "development.json",
                "stories.json",
                "clubs.json"
            ];

            const results = await Promise.all(
                files.map(async function (file) {
                    const response = await fetch("./Data/" + file);

                    if (!response.ok) {
                        throw new Error(file + " could not be loaded");
                    }

                    return response.json();
                })
            );

            const [
                mountainData,
                historyData,
                recordData,
                hazardsData,
                developmentData,
                storiesData,
                clubsData
            ] = results;

            // WEBSITE INFORMATION
            const website = mountainData.website || {};

            setText(document, ".hero-content h2", website.tagline);
            setText(document, ".hero-content small", website.heroSubtitle);
            setText(document, ".hero-content p", website.heroDescription);

            // ABOUT SECTION
            const aboutSection = document.querySelector(".about-text");

            if (aboutSection) {
                setText(aboutSection, ".tag", website.aboutTag);

                const aboutHeading = aboutSection.querySelector("h2");

                if (aboutHeading && website.aboutTitle) {
                    aboutHeading.textContent = website.aboutTitle;
                }

                const aboutParagraphs = aboutSection.querySelectorAll("p");

                if (Array.isArray(website.aboutDescription)) {
                    website.aboutDescription.forEach(function (description, index) {
                        if (aboutParagraphs[index]) {
                            aboutParagraphs[index].textContent = description;
                        }
                    });
                } else if (aboutParagraphs[0]) {
                    aboutParagraphs[0].textContent = website.aboutDescription || "";
                }
            }

            // WEBSITE STATISTICS
            updateCards(".stats-container .stat", mountainData.statistics,
                function (card, item) {
                    setText(card, "h2", item.number);
                    setText(card, "p", item.label);
                }
            );

            // EXPEDITIONS
            updateCards(".expedition-grid .expedition-card", mountainData.expeditions,
                function (card, item) {
                    setText(card, ".location", item.location);
                    setText(card, "h3", item.name);
                    setText(card, "p", item.description);

                    const info = card.querySelectorAll(".expedition-info span");

                    if (info[0]) info[0].textContent = item.height || "";
                    if (info[1]) info[1].textContent = item.duration || "";

                    setImage(card, ".expedition-image img", item.image, item.name);
                }
            );

            // MOUNTAIN RECORD STATISTICS
            updateCards(".records-stats .records-stat",
                recordData.records?.statistics,
                function (card, item) {
                    setText(card, "h3", item.number);
                    setText(card, "p", item.label);
                }
            );

            // HIGHEST MOUNTAIN PEAKS
            updateCards(".records-history .history-row",
                recordData.records?.peaks,
                function (card, item) {
                    const spans = card.querySelectorAll("span");

                    if (spans[0]) spans[0].textContent = item.height || "";

                    setText(card, "h4", item.name);
                    setText(card, "p", item.location);
                }
            );

            // GUIDELINES
            updateCards(".guidelines-grid .guideline-card",
                hazardsData.guidelines,
                function (card, item) {
                    setText(card, "h3", item.title);
                    setText(card, "p", item.description);
                }
            );

            // GALLERY
            updateCards(".gallery-grid .gallery-card", mountainData.gallery,
                function (card, item) {
                    setText(card, ".gallery-info h3", item.title);
                    setText(card, ".gallery-info p", item.location);

                    setImage(card, "img", item.image, item.title);
                }
            );

            // MOUNTAIN TYPES
            updateCards("#types .extra-grid .extra-card", mountainData.types,
                function (card, item) {
                    setText(card, ".extra-info h3", item.name);
                    setText(card, ".extra-info p", item.description);

                    setImage(card, "img", item.image, item.name);
                }
            );

            // TECHNIQUES
            updateCards(".techniques-grid .technique-card",
                developmentData.techniques,
                function (card, item) {
                    setText(card, "h3", item.name);
                    setText(card, "p", item.description);
                }
            );

            // SHELTERING
            updateCards(".sheltering-grid .shelter-card", mountainData.sheltering,
                function (card, item) {
                    setText(card, ".extra-info h3", item.name);
                    setText(card, ".extra-info p", item.description);

                    setImage(card, "img", item.image, item.name);
                }
            );

            // HAZARDS
            updateCards(".hazards-grid .hazard-card", hazardsData.hazards,
                function (card, item) {
                    setText(card, "h3", item.name);
                    setText(card, "p", item.description);
                }
            );

            // ORGANIZATIONS
            updateCards(".organizations-grid .organization-card",
                clubsData.organizations,
                function (card, item) {
                    setText(card, "h3", item.name);
                    setText(card, "p", item.description);
                    setText(card, "span", item.location);
                }
            );

            // VIDEOS
            updateCards(".videos-grid .video-card", storiesData.videos,
                function (card, item) {
                    setText(card, ".video-content h3", item.title);
                    setText(card, ".video-content p", item.description);

                    if (item.youtubeId) {
                        card.setAttribute(
                            "href",
                            "https://www.youtube.com/watch?v=" + item.youtubeId
                        );

                        setImage(
                            card,
                            ".video-thumbnail img",
                            "https://img.youtube.com/vi/" +
                            item.youtubeId + "/hqdefault.jpg",
                            item.title
                        );
                    }
                }
            );

            // LATEST DEVELOPMENTS
            updateCards(".developments-grid .development-card",
                developmentData.developments,
                function (card, item) {
                    setText(card, ".development-info span", item.category);
                    setText(card, ".development-info h3", item.title);
                    setText(card, ".development-info p", item.description);

                    setImage(card, "img", item.image, item.title);
                }
            );

            // SUCCESS STORIES
            updateCards(".success-grid .success-card",
                storiesData.successStories,
                function (card, item) {
                    setText(card, ".success-year", item.year);
                    setText(card, ".success-content h3", item.name);
                    setText(card, ".success-content p", item.description);

                    setImage(card, ".success-image img", item.image, item.name);
                }
            );

            // HISTORY SECTION
            const history = historyData.history || {};

            setImage(
                document.querySelector(".history-content"),
                ".history-image img",
                history.image,
                "Mountain history"
            );

            const historyParagraphs =
                document.querySelectorAll(".history-text p");

            if (Array.isArray(history.description)) {
                history.description.forEach(function (description, index) {
                    if (historyParagraphs[index]) {
                        historyParagraphs[index].textContent = description;
                    }
                });
            }

            // HISTORY TIMELINE
            updateCards(".history-timeline .timeline-card", history.timeline,
                function (card, item) {
                    setText(card, "span", item.year);
                    setText(card, "h3", item.title);
                    setText(card, "p", item.description);
                }
            );

            // OUR GUIDES
            updateCards(".guides-grid .guide-card", mountainData.guides,
                function (card, item) {
                    setText(card, ".guide-info h3", item.name);
                    setText(card, ".guide-info span", item.role);
                    setText(card, ".guide-info p", item.description);

                    setImage(card, "img", item.image, item.name);
                }
            );

            // LAST DEPARTURE
            const departure = mountainData.departure || {};
            const departureSection = document.querySelector(".departure-box");

            if (departureSection) {
                setText(departureSection, ".departure-label", departure.label);
                setText(departureSection, ".departure-info h3", departure.title);
                setText(departureSection, ".departure-info > p", departure.description);

                setImage(
                    departureSection,
                    ".departure-image img",
                    departure.image,
                    departure.title
                );

                const details =
                    departureSection.querySelectorAll(".departure-details h4");

                if (details[0]) details[0].textContent = departure.destination || "";
                if (details[1]) details[1].textContent = departure.date || "";
                if (details[2]) details[2].textContent = departure.status || "";
            }

            // FOOTER
            const footer = mountainData.footer || {};

            setText(document, ".footer-about p", footer.description);
            setText(document, ".footer-bottom p", footer.copyright);

            console.log("All 7 Alpine Ascents JSON files loaded successfully!");

        } catch (error) {
            console.error("JSON Loading Error:", error);
        }
    }

    loadWebsiteData();

});

// LIVE DATE AND TIME made by alyan ya thora muskil kaam ka 
function updateDateTime() {

    const now = new Date();

    const date = new Intl.DateTimeFormat("en-PK", {
        timeZone: "Asia/Karachi",
        day: "2-digit",
        month: "short",
        year: "numeric"
    }).format(now);

    const time = new Intl.DateTimeFormat("en-PK", {
        timeZone: "Asia/Karachi",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    }).format(now);

    document.querySelectorAll(".currentDate").forEach(function(element) {
        element.textContent = date;
    });

    document.querySelectorAll(".currentTime").forEach(function(element) {
        element.textContent = time;
    });
}

updateDateTime();

setInterval(updateDateTime, 1000);

// javascript ya katam made by ALYAN===========>