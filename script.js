document.addEventListener("DOMContentLoaded", () => {
    const curtain = document.querySelector(".unveil-curtain");
    const deck = document.getElementById("deck-container");
    const slides = Array.from(document.querySelectorAll(".slide-section"));
    const dots = Array.from(document.querySelectorAll(".deck-pagination .dot"));
    const slideNumEl = document.getElementById("current-slide-num");
    const badge = document.getElementById("predictive-badge");

    // 1. Dismiss cinematic unveil curtain
    if (curtain) {
        setTimeout(() => curtain.classList.add("hidden"), 750);
    }

    // 2. Track active slide and update indicator + pagination dots
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const index = slides.indexOf(entry.target);
                    if (index !== -1) {
                        if (slideNumEl) {
                            slideNumEl.textContent = String(index + 1).padStart(2, "0");
                        }
                        dots.forEach((dot, i) => {
                            dot.classList.toggle("active", i === index);
                        });
                    }
                }
            });
        },
        { root: deck, threshold: 0.55 }
    );

    slides.forEach((slide) => observer.observe(slide));

    // 3. Smooth scroll on pagination dot clicks
    dots.forEach((dot) => {
        dot.addEventListener("click", () => {
            const target = document.getElementById(dot.dataset.target);
            if (target) {
                target.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    // 4. Predictive intent badge on upward scroll
    let lastScrollTop = 0;
    let badgeTimer = null;

    if (deck && badge) {
        deck.addEventListener("scroll", () => {
            const st = deck.scrollTop;
            if (st < lastScrollTop && st > 40) {
                badge.classList.add("visible");
                clearTimeout(badgeTimer);
                badgeTimer = setTimeout(() => badge.classList.remove("visible"), 1200);
            }
            lastScrollTop = st;
        });
    }

    // 5. Subtle live telemetry updates on Slide 05
    const nodesEl = document.getElementById("active-nodes");
    const latencyEl = document.getElementById("latency-val");
    const tickEl = document.getElementById("tick-rate");

    if (nodesEl && latencyEl && tickEl) {
        setInterval(() => {
            const nodes = 1020 + Math.floor(Math.random() * 10);
            const latency = (0.39 + Math.random() * 0.06).toFixed(2);
            const tick = (127.8 + Math.random() * 0.4).toFixed(1);
            nodesEl.textContent = nodes.toLocaleString();
            latencyEl.textContent = `${latency}ms`;
            tickEl.textContent = `${tick} Hz`;
        }, 2500);
    }
});
