
document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // 1. NAVIGATION ET LIENS ACTIFS
    // ==========================================

    const header = document.querySelector("#header");
    const nav = document.querySelector(".nav-links");
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelectorAll(".nav-links a");

    // Toutes les sections, y compris FORMATIONS
    const sections = Array.from(
        document.querySelectorAll("main section[id]")
    );

    let scrollScheduled = false;

    // Mettre à jour le lien actif selon la section affichée
    function updateActiveLink() {

        if (!sections.length) return;

        const headerHeight = header
            ? header.getBoundingClientRect().height
            : 0;

        const activationLine = headerHeight + 100;
        let currentSection = sections[0];

        // Chercher la dernière section dont le haut
        // a dépassé la ligne de détection
        for (const section of sections) {
            const position = section.getBoundingClientRect().top;

            if (position <= activationLine) {
                currentSection = section;
            } else {
                break;
            }
        }

        // Si on est tout en bas de la page,
        // activer la dernière section
        const atBottom =
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 5;

        if (atBottom) {
            currentSection = sections[sections.length - 1];
        }

        navLinks.forEach(link => {
            const isActive =
                link.getAttribute("href") === "#" + currentSection.id;

            link.classList.toggle("active", isActive);
        });
    }

    // Optimiser la détection pendant le défilement
    function handleScroll() {

        if (scrollScheduled) return;

        scrollScheduled = true;

        window.requestAnimationFrame(function () {

            updateActiveLink();

            if (header) {
                header.classList.toggle("scrolled", window.scrollY > 30);
            }

            scrollScheduled = false;
        });
    }

    window.addEventListener("scroll", handleScroll, { passive: true });

    window.addEventListener("resize", updateActiveLink);

    // Détection initiale
    updateActiveLink();


    // ==========================================
    // 2. MENU MOBILE
    // ==========================================

    if (menuToggle && nav) {

        menuToggle.addEventListener("click", function () {

            const isOpen = nav.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Fermer le menu" : "Ouvrir le menu"
            );

            menuToggle.textContent = isOpen ? "✕" : "☰";
        });

        // Fermer le menu après un clic sur un lien
        navLinks.forEach(link => {

            link.addEventListener("click", function () {

                nav.classList.remove("open");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Ouvrir le menu");
                menuToggle.textContent = "☰";
            });
        });

        // Fermer avec la touche Échap
        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                nav.classList.remove("open");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Ouvrir le menu");
                menuToggle.textContent = "☰";
            }
        });

        // Fermer le menu si on repasse en grand écran
        window.addEventListener("resize", function () {

            if (window.innerWidth > 768) {

                nav.classList.remove("open");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "☰";
            }
        });
    }


    // ==========================================
    // 3. DÉFILEMENT FLUIDE DES LIENS
    // ==========================================

    function scrollToSection(sectionId) {

        const target = document.getElementById(sectionId);

        if (!target) return;

        const headerHeight = header
            ? header.getBoundingClientRect().height
            : 0;

        const targetPosition =
            target.getBoundingClientRect().top +
            window.scrollY -
            headerHeight;

        window.scrollTo({
            top: targetPosition,
            behavior: "smooth"
        });
    }

    // Navigation du menu
    navLinks.forEach(link => {

        link.addEventListener("click", function (event) {

            const href = this.getAttribute("href");

            if (!href || !href.startsWith("#")) return;

            const sectionId = href.substring(1);

            if (!document.getElementById(sectionId)) return;

            event.preventDefault();

            scrollToSection(sectionId);

            history.replaceState(null, "", "#" + sectionId);
        });
    });

    // Boutons Découvrir mon profil, Me contacter,
    // Retour à l'accueil
    document.querySelectorAll("[data-page]").forEach(button => {

        button.addEventListener("click", function () {

            const sectionId = this.getAttribute("data-page");

            scrollToSection(sectionId);

            history.replaceState(null, "", "#" + sectionId);
        });
    });


    // ==========================================
    // 4. ANNÉE AUTOMATIQUE DU FOOTER
    // ==========================================

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // ==========================================
    // 5. CHARGEMENT DE CHART.JS
    // ==========================================

    function initializeCharts() {

        if (typeof Chart === "undefined") {
            console.error("Chart.js n'a pas pu être chargé.");
            return;
        }

        // Éviter de recréer les graphiques
        Chart.defaults.color = "#b8c5c8";
        Chart.defaults.font.family = "Arial, sans-serif";

        const years = [
            "2010-2011",
            "2011-2012",
            "2012-2013",
            "2013-2014",
            "2014-2015"
        ];

        const grades = [10.14, 10.83, 10.28, 11.46, 11.81];

        const credits = [45, 120, 180, 120, 90];

        const cumulativeCredits = [45, 165, 345, 465, 555];

        const commonOptions = {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: "#b8c5c8"
                    }
                }
            }
        };


        // ------------------------------------------
        // GRAPHIQUE 1 : ÉVOLUTION DES MOYENNES
        // ------------------------------------------

        const gradesCanvas = document.getElementById("gradesChart");

        if (gradesCanvas) {

            new Chart(gradesCanvas, {
                type: "line",

                data: {
                    labels: years,

                    datasets: [{
                        label: "Moyenne annuelle",
                        data: grades,
                        borderColor: "#45d6c5",
                        backgroundColor: "rgba(69, 214, 197, 0.15)",
                        borderWidth: 3,
                        pointRadius: 5,
                        pointBackgroundColor: "#45d6c5",
                        tension: 0.35,
                        fill: true
                    }]
                },

                options: {
                    ...commonOptions,

                    scales: {
                        y: {
                            beginAtZero: false,
                            min: 8,
                            max: 14,
                            ticks: {
                                color: "#b8c5c8"
                            },
                            grid: {
                                color: "rgba(255,255,255,0.08)"
                            }
                        },

                        x: {
                            ticks: {
                                color: "#b8c5c8"
                            },
                            grid: {
                                display: false
                            }
                        }
                    }
                }
            });
        }


        // ------------------------------------------
        // GRAPHIQUE 2 : CRÉDITS PAR ANNÉE
        // ------------------------------------------

        const creditsCanvas = document.getElementById("creditsChart");

        if (creditsCanvas) {

            new Chart(creditsCanvas, {
                type: "bar",

                data: {
                    labels: years,

                    datasets: [{
                        label: "Crédits obtenus",
                        data: credits,
                        backgroundColor: [
                            "#45d6c5",
                            "#37b7ae",
                            "#318f91",
                            "#397b88",
                            "#536f91"
                        ],
                        borderRadius: 6
                    }]
                },

                options: {
                    ...commonOptions,

                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                color: "#b8c5c8"
                            },
                            grid: {
                                color: "rgba(255,255,255,0.08)"
                            }
                        },

                        x: {
                            ticks: {
                                color: "#b8c5c8"
                            },
                            grid: {
                                display: false
                            }
                        }
                    }
                }
            });
        }


        // ------------------------------------------
        // GRAPHIQUE 3 : RÉPARTITION DES CRÉDITS
        // ------------------------------------------

        const distributionCanvas =
            document.getElementById("distributionChart");

        if (distributionCanvas) {

            new Chart(distributionCanvas, {
                type: "doughnut",

                data: {
                    labels: years,

                    datasets: [{
                        label: "Répartition des crédits",
                        data: credits,

                        backgroundColor: [
                            "#45d6c5",
                            "#37b7ae",
                            "#318f91",
                            "#397b88",
                            "#536f91"
                        ],

                        borderColor: "#10252b",
                        borderWidth: 3
                    }]
                },

                options: {
                    ...commonOptions,

                    plugins: {
                        ...commonOptions.plugins,

                        legend: {
                            position: "bottom",
                            labels: {
                                color: "#b8c5c8",
                                padding: 12
                            }
                        }
                    }
                }
            });
        }


        // ------------------------------------------
        // GRAPHIQUE 4 : PROGRESSION GLOBALE
        // ------------------------------------------

        const progressCanvas =
            document.getElementById("progressChart");

        if (progressCanvas) {

            new Chart(progressCanvas, {
                type: "line",

                data: {
                    labels: years,

                    datasets: [{
                        label: "Crédits cumulés",
                        data: cumulativeCredits,
                        borderColor: "#45d6c5",
                        backgroundColor: "rgba(69, 214, 197, 0.15)",
                        borderWidth: 3,
                        pointRadius: 5,
                        pointBackgroundColor: "#45d6c5",
                        tension: 0.35,
                        fill: true
                    }]
                },

                options: {
                    ...commonOptions,

                    scales: {
                        y: {
                            beginAtZero: true,
                            max: 600,
                            ticks: {
                                color: "#b8c5c8"
                            },
                            grid: {
                                color: "rgba(255,255,255,0.08)"
                            }
                        },

                        x: {
                            ticks: {
                                color: "#b8c5c8"
                            },
                            grid: {
                                display: false
                            }
                        }
                    }
                }
            });
        }
    }


    // Charger Chart.js automatiquement si nécessaire
    function loadChartJS() {

        if (typeof Chart !== "undefined") {
            initializeCharts();
            return;
        }

        const script = document.createElement("script");

        script.src =
            "https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.min.js";

        script.onload = initializeCharts;

        script.onerror = function () {
            console.error("Impossible de charger Chart.js. Vérifiez votre connexion Internet.");
        };

        document.head.appendChild(script);
    }

    loadChartJS();

});
