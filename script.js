document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // LANGUAGE MANAGEMENT
    // ==========================================

    const body = document.body;

    const btnFr = document.getElementById("btn-fr");
    const btnEn = document.getElementById("btn-en");

    function setLanguage(language) {

        if (language === "en") {

            body.classList.remove("lang-fr");
            body.classList.add("lang-en");

            document.documentElement.lang = "en";

            btnEn.classList.add("active");
            btnFr.classList.remove("active");

        } else {

            body.classList.remove("lang-en");
            body.classList.add("lang-fr");

            document.documentElement.lang = "fr";

            btnFr.classList.add("active");
            btnEn.classList.remove("active");
        }

        try {
            localStorage.setItem("preferredLanguage", language);
        } catch (error) {
            console.warn("Language preference could not be saved.");
        }
    }

    if (btnFr && btnEn) {

        btnFr.addEventListener("click", function () {
            setLanguage("fr");
        });

        btnEn.addEventListener("click", function () {
            setLanguage("en");
        });

        let savedLanguage = "fr";

        try {
            savedLanguage = localStorage.getItem("preferredLanguage") || "fr";
        } catch (error) {
            console.warn("Could not retrieve language preference.");
        }

        setLanguage(savedLanguage === "en" ? "en" : "fr");
    }


    // ==========================================
    // BARCODE GENERATION
    // ==========================================

    const barcode = document.querySelector(".barcode");

    if (barcode && barcode.children.length === 0) {

        const bars = 46;

        for (let i = 0; i < bars; i++) {

            const bar = document.createElement("span");

            const width = Math.random() > 0.7 ? 4 : 2;
            const height = 60 + Math.random() * 40;

            bar.style.width = width + "px";
            bar.style.height = height + "%";

            barcode.appendChild(bar);
        }
    }


    // ==========================================
    // SCROLL REVEAL ANIMATION
    // ==========================================

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("in");

                        observer.unobserve(entry.target);
                    }

                });

            },

            {
                threshold: 0.15
            }

        );

        revealElements.forEach(function (element) {
            observer.observe(element);
        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("in");
        });
    }

});