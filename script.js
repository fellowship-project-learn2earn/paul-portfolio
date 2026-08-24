/* =====================================
   MATRIX RAIN
===================================== */

const canvas = document.getElementById("matrix");

const ctx = canvas.getContext("2d");

let width;
let height;

let columns;
let drops;


const characters =
    "01ABCDEFGHIJKLMNOPQRSTUVWXYZ{}[]<>/";


function resizeMatrix() {

    width = canvas.width = window.innerWidth;

    height = canvas.height = window.innerHeight;

    columns = Math.floor(width / 15);

    drops = Array(columns)
        .fill(1)
        .map(() => Math.random() * -50);

}


function drawMatrix() {

    ctx.fillStyle = "rgba(2, 11, 2, 0.08)";

    ctx.fillRect(
        0,
        0,
        width,
        height
    );


    ctx.fillStyle = "#00ff41";

    ctx.font = "12px monospace";


    drops.forEach(
        (drop, index) => {

            const character =
                characters[
                    Math.floor(
                        Math.random() *
                        characters.length
                    )
                ];


            ctx.fillText(
                character,
                index * 15,
                drop * 15
            );


            if (
                drop * 15 > height &&
                Math.random() > 0.975
            ) {

                drops[index] = 0;

            }


            drops[index]++;

        }
    );


    requestAnimationFrame(drawMatrix);

}


window.addEventListener(
    "resize",
    resizeMatrix
);


resizeMatrix();

drawMatrix();



/* =====================================
   TYPING ANIMATION
===================================== */

const roles = [

    "AI & Machine Learning Developer",

    "Python Developer",

    "Software Developer",

    "AI Enthusiast",

    "Web3 Enthusiast"

];


const typedText =
    document.getElementById("typedText");


let roleIndex = 0;

let characterIndex = 0;

let deleting = false;


function typeRole() {

    const currentRole =
        roles[roleIndex];


    if (!deleting) {

        typedText.textContent =
            currentRole.substring(
                0,
                characterIndex
            );

        characterIndex++;


        if (
            characterIndex >
            currentRole.length
        ) {

            deleting = true;

            setTimeout(
                typeRole,
                1500
            );

            return;

        }

    } else {

        typedText.textContent =
            currentRole.substring(
                0,
                characterIndex
            );

        characterIndex--;


        if (characterIndex < 0) {

            deleting = false;

            roleIndex =
                (roleIndex + 1) %
                roles.length;

            characterIndex = 0;

        }

    }


    setTimeout(
        typeRole,
        deleting ? 45 : 85
    );

}


typeRole();



/* =====================================
   MOBILE NAVIGATION
===================================== */

const menuBtn =
    document.getElementById("menuBtn");


const navLinks =
    document.getElementById("navLinks");


menuBtn.addEventListener(
    "click",
    () => {

        navLinks.classList.toggle(
            "open"
        );

    }
);


document
    .querySelectorAll(".nav-links a")
    .forEach(
        link => {

            link.addEventListener(
                "click",
                () => {

                    navLinks.classList.remove(
                        "open"
                    );

                }
            );

        }
    );



/* =====================================
   SCROLL REVEAL
===================================== */

const revealObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(
                entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "show"
                        );

                    }

                }
            );

        },
        {
            threshold: 0.12
        }
    );


document
    .querySelectorAll(".reveal")
    .forEach(
        element => {

            revealObserver.observe(
                element
            );

        }
    );



/* =====================================
   BLOG FILTER
===================================== */

const filterButtons =
    document.querySelectorAll(
        ".filter"
    );


const blogCards =
    document.querySelectorAll(
        ".blog-card"
    );


filterButtons.forEach(
    button => {

        button.addEventListener(
            "click",
            () => {

                filterButtons.forEach(
                    btn =>
                        btn.classList.remove(
                            "active"
                        )
                );


                button.classList.add(
                    "active"
                );


                const filter =
                    button.dataset.filter;


                blogCards.forEach(
                    card => {

                        if (
                            filter === "all" ||
                            card.dataset.category ===
                            filter
                        ) {

                            card.style.display =
                                "flex";

                        } else {

                            card.style.display =
                                "none";

                        }

                    }
                );

            }
        );

    }
);



/* =====================================
   SKILLS TABS
===================================== */

const skillTabs =
    document.querySelectorAll(
        ".skill-tab"
    );


const skillPanels =
    document.querySelectorAll(
        ".skill-panel"
    );


skillTabs.forEach(
    tab => {

        tab.addEventListener(
            "click",
            () => {

                skillTabs.forEach(
                    item =>
                        item.classList.remove(
                            "active"
                        )
                );


                skillPanels.forEach(
                    panel =>
                        panel.classList.remove(
                            "active"
                        )
                );


                tab.classList.add(
                    "active"
                );


                const panel =
                    document.getElementById(
                        tab.dataset.panel
                    );


                panel.classList.add(
                    "active"
                );

            }
        );

    }
);



/* =====================================
   PROGRESS BARS
===================================== */

const progressBars =
    document.querySelectorAll(
        ".progress span"
    );


const progressObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(
                entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        const progress =
                            entry.target.dataset
                                .progress;


                        entry.target.style.width =
                            progress + "%";

                    }

                }
            );

        },
        {
            threshold: 0.5
        }
    );


progressBars.forEach(
    bar =>
        progressObserver.observe(
            bar
        )
);



/* =====================================
   ACTIVE NAVIGATION
===================================== */

const sections =
    document.querySelectorAll(
        "main section"
    );


const navigationLinks =
    document.querySelectorAll(
        ".nav-links a"
    );


const sectionObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(
                entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        navigationLinks
                            .forEach(
                                link => {

                                    link.classList.toggle(
                                        "active",
                                        link.getAttribute(
                                            "href"
                                        ) ===
                                        "#" +
                                        entry.target.id
                                    );

                                }
                            );

                    }

                }
            );

        },
        {
            rootMargin:
                "-35% 0px -55% 0px"
        }
    );


sections.forEach(
    section =>
        sectionObserver.observe(
            section
        )
);



/* =====================================
   CONTACT FORM
===================================== */

const contactForm =
    document.getElementById(
        "contactForm"
    );


contactForm.addEventListener(
    "submit",
    event => {

        event.preventDefault();


        const name =
            document.getElementById(
                "name"
            ).value;


        const email =
            document.getElementById(
                "email"
            ).value;


        const message =
            document.getElementById(
                "message"
            ).value;


        const subject =
            encodeURIComponent(
                "Portfolio Contact from " +
                name
            );


        const body =
            encodeURIComponent(

                "Name: " +
                name +

                "\nEmail: " +
                email +

                "\n\nMessage:\n" +
                message

            );


        window.location.href =
            "mailto:aladeayomide379" +
            "?subject=" +
            subject +
            "&body=" +
            body;

    }
);



/* =====================================
   BACK TO TOP
===================================== */

const backToTop =
    document.getElementById(
        "backToTop"
    );


window.addEventListener(
    "scroll",
    () => {

        if (
            window.scrollY > 500
        ) {

            backToTop.classList.add(
                "show"
            );

        } else {

            backToTop.classList.remove(
                "show"
            );

        }

    }
);


backToTop.addEventListener(
    "click",
    () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }
);