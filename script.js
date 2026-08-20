// ==========================================
// SIVANESAN PORTFOLIO
// ADVANCED INTERACTIONS
// ==========================================


/* ==========================================
   LOADER
========================================== */

window.addEventListener("load", () => {

    setTimeout(() => {

        const loader = document.querySelector(".loader");

        if (!loader) return;

        loader.style.opacity = "0";
        loader.style.pointerEvents = "none";
        loader.style.transition = "opacity 0.8s ease";

        setTimeout(() => {
            if (loader) {
                loader.remove();
            }
        }, 900);

    }, 1800);

});


/* ==========================================
   CURSOR
========================================== */

const cursorDot =
    document.querySelector(".cursor-dot");

const cursorRing =
    document.querySelector(".cursor-ring");

let mouseX = 0;
let mouseY = 0;

let ringX = 0;
let ringY = 0;


document.addEventListener("mousemove", (event) => {

    mouseX = event.clientX;
    mouseY = event.clientY;

    if (cursorDot) {

        cursorDot.style.left =
            mouseX + "px";

        cursorDot.style.top =
            mouseY + "px";

    }

});


function animateCursor() {

    ringX += (mouseX - ringX) * 0.13;
    ringY += (mouseY - ringY) * 0.13;

    if (cursorRing) {

        cursorRing.style.left =
            ringX + "px";

        cursorRing.style.top =
            ringY + "px";

    }

    requestAnimationFrame(animateCursor);
}

animateCursor();


const hoverElements =
    document.querySelectorAll(
        "a, button, .skill-card, .project-card-large, .profile-frame"
    );


hoverElements.forEach((element) => {

    element.addEventListener("mouseenter", () => {

        if (cursorRing) {
            cursorRing.classList.add("active");
        }

    });

    element.addEventListener("mouseleave", () => {

        if (cursorRing) {
            cursorRing.classList.remove("active");
        }

    });

});


/* ==========================================
   SCROLL PROGRESS
========================================== */

window.addEventListener("scroll", () => {

    const scrollTop =
        window.scrollY;

    const height =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress =
        height > 0
            ? (scrollTop / height) * 100
            : 0;

    const progressBar =
        document.querySelector(".scroll-progress");

    if (progressBar) {
        progressBar.style.width =
            progress + "%";
    }

});


/* ==========================================
   PARTICLE SYSTEM
========================================== */

const canvas =
    document.getElementById(
        "particleCanvas"
    );

if (canvas) {

    const ctx =
        canvas.getContext("2d");

    let particles = [];

    let particleCount =
        window.innerWidth < 700
            ? 45
            : 90;


    function resizeCanvas() {

        const dpr =
            window.devicePixelRatio || 1;

        canvas.width =
            window.innerWidth * dpr;

        canvas.height =
            window.innerHeight * dpr;

        canvas.style.width =
            window.innerWidth + "px";

        canvas.style.height =
            window.innerHeight + "px";

        ctx.setTransform(
            dpr,
            0,
            0,
            dpr,
            0,
            0
        );

        particleCount =
            window.innerWidth < 700
                ? 45
                : 90;

    }


    resizeCanvas();


    // IMPORTANT:
    // Do NOT reload the page on resize.
    // Mobile browsers resize the viewport naturally.
    window.addEventListener(
        "resize",
        resizeCanvas
    );


    class Particle {

        constructor() {

            this.x =
                Math.random() *
                window.innerWidth;

            this.y =
                Math.random() *
                window.innerHeight;

            this.size =
                Math.random() * 1.7 + 0.4;

            this.speedX =
                (Math.random() - 0.5) *
                0.25;

            this.speedY =
                (Math.random() - 0.5) *
                0.25;

            this.alpha =
                Math.random() *
                0.5 + 0.15;

        }


        update() {

            this.x +=
                this.speedX;

            this.y +=
                this.speedY;


            if (
                this.x < 0 ||
                this.x > window.innerWidth
            ) {

                this.speedX *= -1;

            }


            if (
                this.y < 0 ||
                this.y > window.innerHeight
            ) {

                this.speedY *= -1;

            }

        }


        draw() {

            ctx.beginPath();

            ctx.arc(
                this.x,
                this.y,
                this.size,
                0,
                Math.PI * 2
            );

            ctx.fillStyle =
                `rgba(0,255,255,${this.alpha})`;

            ctx.fill();

        }

    }


    for (
        let i = 0;
        i < particleCount;
        i++
    ) {

        particles.push(
            new Particle()
        );

    }


    function connectParticles() {

        for (
            let a = 0;
            a < particles.length;
            a++
        ) {

            for (
                let b = a + 1;
                b < particles.length;
                b++
            ) {

                const dx =
                    particles[a].x -
                    particles[b].x;

                const dy =
                    particles[a].y -
                    particles[b].y;

                const distance =
                    Math.sqrt(
                        dx * dx +
                        dy * dy
                    );


                if (distance < 110) {

                    ctx.beginPath();

                    ctx.strokeStyle =
                        `rgba(
                            0,
                            255,
                            255,
                            ${0.08 - distance / 1800}
                        )`;

                    ctx.lineWidth = 0.5;

                    ctx.moveTo(
                        particles[a].x,
                        particles[a].y
                    );

                    ctx.lineTo(
                        particles[b].x,
                        particles[b].y
                    );

                    ctx.stroke();

                }

            }

        }

    }


    function animateParticles() {

        ctx.clearRect(
            0,
            0,
            window.innerWidth,
            window.innerHeight
        );


        particles.forEach(
            particle => {

                particle.update();
                particle.draw();

            }
        );


        connectParticles();


        requestAnimationFrame(
            animateParticles
        );

    }


    animateParticles();

}


/* ==========================================
   SCROLL REVEAL
========================================== */

const revealSections =
    document.querySelectorAll(
        ".reveal-section"
    );


const observer =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(
                entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "visible"
                        );

                    }

                }
            );

        },
        {
            threshold: 0.12
        }
    );


revealSections.forEach(
    section => {

        observer.observe(section);

    }
);


/* ==========================================
   PROFILE 3D PARALLAX
========================================== */

const hero =
    document.querySelector(".hero");

const profile =
    document.querySelector(".profile-frame");

const orbitOne =
    document.querySelector(".orbit-one");

const orbitTwo =
    document.querySelector(".orbit-two");


if (hero && profile) {

    hero.addEventListener(
        "mousemove",
        (event) => {

            if (
                window.innerWidth < 900
            ) return;


            const rect =
                hero.getBoundingClientRect();


            const x =
                event.clientX -
                rect.left;

            const y =
                event.clientY -
                rect.top;


            const centerX =
                rect.width / 2;

            const centerY =
                rect.height / 2;


            const rotateY =
                (x - centerX) /
                45;

            const rotateX =
                (centerY - y) /
                45;


            profile.style.transform =
                `
                perspective(1200px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateZ(15px)
                `;


            if (orbitOne) {

                orbitOne.style.transform =
                    `
                    rotateX(65deg)
                    rotateZ(${rotateY * 2}deg)
                    `;

            }


            if (orbitTwo) {

                orbitTwo.style.transform =
                    `
                    rotateX(65deg)
                    rotateZ(${-rotateY * 2}deg)
                    `;

            }

        }
    );


    hero.addEventListener(
        "mouseleave",
        () => {

            profile.style.transform =
                `
                perspective(1200px)
                rotateX(0deg)
                rotateY(0deg)
                translateZ(0)
                `;

        }
    );

}


/* ==========================================
   MAGNETIC BUTTONS
========================================== */

const magneticButtons =
    document.querySelectorAll(
        ".magnetic-btn"
    );


magneticButtons.forEach(
    button => {

        button.addEventListener(
            "mousemove",
            event => {

                const rect =
                    button.getBoundingClientRect();


                const x =
                    event.clientX -
                    rect.left -
                    rect.width / 2;


                const y =
                    event.clientY -
                    rect.top -
                    rect.height / 2;


                button.style.transform =
                    `
                    translate(
                        ${x * 0.18}px,
                        ${y * 0.18}px
                    )
                    `;

            }
        );


        button.addEventListener(
            "mouseleave",
            () => {

                button.style.transform =
                    "translate(0,0)";

            }
        );

    }
);


/* ==========================================
   SKILL CARD TILT
========================================== */

const cards =
    document.querySelectorAll(
        ".skill-card"
    );


cards.forEach(card => {

    card.addEventListener(
        "mousemove",
        event => {

            if (
                window.innerWidth < 900
            ) return;


            const rect =
                card.getBoundingClientRect();


            const x =
                event.clientX -
                rect.left;

            const y =
                event.clientY -
                rect.top;


            const rotateX =
                -(y - rect.height / 2) /
                12;

            const rotateY =
                (x - rect.width / 2) /
                12;


            card.style.transform =
                `
                perspective(800px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateY(-8px)
                `;

        }
    );


    card.addEventListener(
        "mouseleave",
        () => {

            card.style.transform =
                "translateY(0)";

        }
    );

});


/* ==========================================
   SMOOTH SECTION PARALLAX
========================================== */

window.addEventListener(
    "scroll",
    () => {

        const scroll =
            window.scrollY;


        const heroGrid =
            document.querySelector(
                ".hero-grid"
            );


        if (heroGrid) {

            heroGrid.style.transform =
                `translateY(${scroll * 0.15}px)`;

        }

    }
);


/* ==========================================
   IMAGE MOUSE GLOW
========================================== */

document.addEventListener(
    "mousemove",
    event => {

        const image =
            document.querySelector(
                ".profile-frame"
            );


        if (!image) return;


        const rect =
            image.getBoundingClientRect();


        const x =
            event.clientX -
            rect.left;


        const y =
            event.clientY -
            rect.top;


        if (
            x >= 0 &&
            x <= rect.width &&
            y >= 0 &&
            y <= rect.height
        ) {

            image.style.boxShadow =
                `
                ${x - rect.width / 2}px
                ${y - rect.height / 2}px
                80px
                rgba(0,255,255,.12),

                inset 0 0 50px
                rgba(0,255,255,.08)
                `;

        }

    }
);