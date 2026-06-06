

const ghost = document.getElementById("ghost");

ghost.addEventListener("mouseenter", () => {

    let x = Math.random() * (window.innerWidth - 120);
    let y = Math.random() * (window.innerHeight - 120);

    ghost.style.left = x + "px";
    ghost.style.top = y + "px";
});

const toggle = document.getElementById("themeToggle");

let isNight = false;

toggle.addEventListener("click", () => {

    if (!isNight) {

        document.body.style.backgroundColor = "#007896";

        ghost.style.filter =
            "drop-shadow(0 0 20px white)";

        createStars();

        toggle.innerHTML = "☀️";

        isNight = true;
    } else {

        document.body.style.backgroundColor = "#d15b56";

        ghost.style.filter = "none";

        createClouds();

        toggle.innerHTML = "🌙";

        isNight = false;
    }
});
function createStars() {

    const sky = document.getElementById("sky");

    sky.innerHTML = "";

    for (let i = 0; i < 50; i++) {

        const star = document.createElement("div");

        star.className = "star";

        star.innerHTML = "⭐";

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.animationDuration =
            (Math.random() * 3 + 0.5) + "s";
        star.addEventListener("click", () => {

            star.style.animation =
                "fall 2s forwards";
            const moon = document.createElement("div");

            moon.innerHTML = "🌙";

            moon.style.position = "absolute";
            moon.style.top = "30px";
            moon.style.right = "80px";
            moon.style.fontSize = "100px";

            sky.appendChild(moon);
        });

        function createClouds() {

            const sky = document.getElementById("sky");
            sky.innerHTML = "";

            // BIG SUN ☀️
            const sun = document.createElement("div");

            sun.innerHTML = "☀️";
            sun.id = "sun";

            sky.appendChild(sun);

            // FEW CLOUDS
            for (let i = 0; i < 4; i++) {

                const cloud = document.createElement("div");

                cloud.className = "cloud";
                cloud.innerHTML = "☁️";

                cloud.style.left = (15 + i * 20) + "%";
                cloud.style.top = (10 + Math.random() * 30) + "%";

                cloud.addEventListener("mouseenter", () => {

                    let effect = Math.random();

                    // THUNDER
                    if (effect < 0.5) {

                        cloud.innerHTML = "⚡";

                        document.body.style.filter = "brightness(2)";

                        setTimeout(() => {

                            document.body.style.filter = "brightness(1)";
                            cloud.innerHTML = "☁️";

                        }, 200);

                    }

                    // RAIN
                    else {

                        cloud.innerHTML = "🌧️";

                        setTimeout(() => {

                            cloud.innerHTML = "☁️";

                        }, 1200);
                    }
                });

                sky.appendChild(cloud);
            }
        }
        createStars();
    }
}