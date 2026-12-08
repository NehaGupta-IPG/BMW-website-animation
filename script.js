
const panels = document.querySelectorAll(".car-panel");

const fullscreen = document.getElementById("fullscreen");
const fullscreenWrap = document.getElementById("fullscreenImageWrap");

const closeButton = document.getElementById("closeFullscreen");

const title = document.getElementById("fullscreenTitle");
const description = document.getElementById("fullscreenDescription");

const modelCopy = {
    ix1: {
        title: "BMW iX1",
        description: "The compact electric SUV."
    },

    ix: {
        title: "BMW iX",
        description: "The all-electric sports activity vehicle."
    },

    i7: {
        title: "BMW i7",
        description: "The all-electric luxury sedan."
    }
};

let activePanel = null;
let activeImage = null;
let imagePlaceholder = null;
let isTransitioning = false;


// ----------------------------------
// PAGE ENTRANCE ANIMATION
// Plays only once on page load
// ----------------------------------

gsap.set(panels, {
    autoAlpha: 0,
    y: 35
});

gsap.set(".intro > *", {
    autoAlpha: 0,
    y: 20
});

const entrance = gsap.timeline({
    defaults: {
        ease: "power3.out"
    }
});

entrance
    .to(".intro > *", {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.12
    })

    .to(panels, {
        autoAlpha: 1,
        y: 0,
        duration: 1,
        stagger: 0.18
    }, 0.35)

    .from(".vehicle-image", {
        scale: 0.82,
        duration: 1.15,
        stagger: 0.18,
        ease: "power2.out"
    }, 0.45);


// ----------------------------------
// OPTIONAL AMBIENT MOVEMENT
// Only the centre car gently floats
// ----------------------------------

gsap.to(".featured .vehicle-image", {
    y: -7,
    duration: 3.2,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1
});


// ----------------------------------
// OPEN FULLSCREEN
// ----------------------------------

function openFullscreen(panel) {

    if (isTransitioning || activePanel) return;

    isTransitioning = true;

    activePanel = panel;

    activeImage = panel.querySelector(".vehicle-image");

    const model = panel.dataset.model;
    const copy = modelCopy[model];

    title.textContent = copy.title;
    description.textContent = copy.description;

    // Remember the original image position
    imagePlaceholder = document.createComment(
        "original-image-position"
    );

    activeImage.parentNode.insertBefore(
        imagePlaceholder,
        activeImage
    );

    // Move the same image into fullscreen
    fullscreenWrap.appendChild(activeImage);

    fullscreen.classList.add("is-open");

    document.body.style.overflow = "hidden";

    gsap.set(fullscreen, {
        autoAlpha: 0
    });

    gsap.set(activeImage, {
        clearProps: "transform"
    });

    gsap.timeline({
        defaults: {
            ease: "power3.inOut"
        },

        onComplete: () => {
            isTransitioning = false;
        }
    })

    .to(fullscreen, {
        autoAlpha: 1,
        duration: 0.45
    })

    .fromTo(activeImage,
        {
            scale: 0.72,
            y: 25
        },
        {
            scale: 1.08,
            y: 0,
            duration: 0.85
        },
        0.05
    )

    .fromTo(".fullscreen-copy",
        {
            autoAlpha: 0,
            y: 24
        },
        {
            autoAlpha: 1,
            y: 0,
            duration: 0.65
        },
        0.35
    );
}


// ----------------------------------
// CLOSE FULLSCREEN
// ----------------------------------

function closeFullscreen() {

    if (!activePanel || isTransitioning) return;

    isTransitioning = true;

    gsap.timeline({
        defaults: {
            ease: "power3.inOut"
        },

        onComplete: () => {

            // Return the same image to its original panel
            imagePlaceholder.parentNode.insertBefore(
                activeImage,
                imagePlaceholder
            );

            imagePlaceholder.remove();

            activeImage.style.transform = "";

            fullscreen.classList.remove("is-open");

            gsap.set(fullscreen, {
                clearProps: "all"
            });

            document.body.style.overflow = "";

            activePanel = null;
            activeImage = null;
            imagePlaceholder = null;

            isTransitioning = false;
        }
    })

    .to(".fullscreen-copy", {
        autoAlpha: 0,
        y: 18,
        duration: 0.25
    }, 0)

    .to(activeImage, {
        scale: 0.72,
        duration: 0.5
    }, 0)

    .to(fullscreen, {
        autoAlpha: 0,
        duration: 0.45
    }, 0.12);
}


// ----------------------------------
// CLICK EVENTS
// ----------------------------------
panels.forEach(panel => {
    panel.addEventListener("click", () => {
        openFullscreen(panel);
    });
});

closeButton.addEventListener("click", closeFullscreen);


// Close with Escape key

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeFullscreen();
    }

});
