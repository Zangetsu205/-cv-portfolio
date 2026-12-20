// ==========================================
// PREMIUM PORTFOLIO MOTION SYSTEM
// ==========================================

// 1. CINEMATIC LIGHTNING OPENING
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    const starsContainer = document.getElementById("loaderStars");
    const percentText = document.getElementById("loaderPercent");
    const progressBar = document.getElementById("loaderProgressBar");

    if (!loader) return;

    // Membuat bintang-bintang kecil pada background opening
    if (starsContainer && !starsContainer.children.length) {
        for (let i = 0; i < 65; i++) {
            const star = document.createElement("span");
            star.className = "loader-star";
            star.style.left = Math.random() * 100 + "%";
            star.style.top = Math.random() * 100 + "%";
            star.style.setProperty("--duration", (3 + Math.random() * 5) + "s");
            star.style.setProperty("--delay", (Math.random() * 5) + "s");
            star.style.setProperty("--drift", (Math.random() * 35 - 17) + "px");
            starsContainer.appendChild(star);
        }
    }

    const duration = 2800;
    const startTime = performance.now();

    function updateLoading(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const percentage = Math.floor(progress * 100);

        if (percentText) percentText.textContent = percentage + "%";
        if (progressBar) progressBar.style.width = percentage + "%";

        if (progress < 1) {
            requestAnimationFrame(updateLoading);
        } else {
            setTimeout(() => {
                loader.classList.add("hidden");
            }, 500);
        }
    }

    requestAnimationFrame(updateLoading);
});

// 2. TYPING ANIMATION
const typing = document.getElementById("typing");
const words = ["Web Developer", "Creative Thinker", "Problem Solver"];

let word = 0;
let char = 0;
let deleting = false;

function type() {
    if (!typing) return;

    const current = words[word];
    typing.textContent = current.substring(0, char);

    if (!deleting && char < current.length) {
        char++;
        setTimeout(type, 100);
    } else if (!deleting) {
        deleting = true;
        setTimeout(type, 1300);
    } else if (char > 0) {
        char--;
        setTimeout(type, 55);
    } else {
        deleting = false;
        word = (word + 1) % words.length;
        setTimeout(type, 300);
    }
}

if (typing) type();

// 3. DIFFERENT REVEAL ANIMATIONS
document.querySelectorAll(".heading.reveal").forEach(el => {
    el.classList.add("reveal-heading");
});

document.querySelectorAll("#about .about-box.reveal").forEach(el => {
    el.classList.add("reveal-left");
});

document.querySelectorAll("#about .details.reveal").forEach(el => {
    el.classList.add("reveal-right");
});

document.querySelectorAll("#skills .technology-logo.reveal").forEach(el => {
    el.classList.add("reveal-zoom");
});

document.querySelectorAll("#skills .skills-description.reveal").forEach(el => {
    el.classList.add("reveal-up");
});

document.querySelectorAll("#projects .project.reveal").forEach((el, index) => {
    el.classList.add(index % 2 === 0 ? "reveal-left" : "reveal-right");
});

document.querySelectorAll("#experience .timeline.reveal").forEach(el => {
    el.classList.add("reveal-left");
});

document.querySelectorAll("#contact .contact-box.reveal").forEach(el => {
    el.classList.add("reveal-zoom");
});

// 4. SCROLL REVEAL OBSERVER
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12,
    rootMargin: "0px 0px -35px 0px"
});

document.querySelectorAll(".reveal").forEach(el => {
    revealObserver.observe(el);
});

// 5. STAGGER ABOUT CARDS
const aboutDetails = document.querySelector("#about .details");

if (aboutDetails) {
    aboutDetails.querySelectorAll(".detail-card").forEach((card, index) => {
        card.style.setProperty("--motion-delay", `${index * 120}ms`);
    });
}

// 6. STAGGER SKILL DETAILS
document.querySelectorAll("#skills .skill-detail").forEach((item, index) => {
    item.style.setProperty("--motion-delay", `${index * 90}ms`);
});

// 7. STAGGER EXPERIENCE ITEMS
document.querySelectorAll("#experience .timeline-item").forEach((item, index) => {
    item.style.setProperty("--motion-delay", `${index * 180}ms`);
});

// 8. SCROLL PROGRESS BAR
const progress = document.createElement("div");
progress.id = "scrollProgress";
document.body.appendChild(progress);

let scrollTicking = false;

function updateScrollProgress() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percentage = scrollable > 0
        ? (window.scrollY / scrollable) * 100
        : 0;

    progress.style.width = `${percentage}%`;
    scrollTicking = false;
}

window.addEventListener("scroll", () => {
    if (!scrollTicking) {
        window.requestAnimationFrame(updateScrollProgress);
        scrollTicking = true;
    }
}, { passive: true });

updateScrollProgress();

// 9. ACTIVE NAVIGATION
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll("#nav a");

const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => {
                const active = link.getAttribute("href") === `#${entry.target.id}`;
                link.classList.toggle("active", active);
            });
        }
    });
}, {
    threshold: 0.25
});

sections.forEach(section => sectionObserver.observe(section));

// 10. MOBILE NAVIGATION
const toggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

if (toggle && nav) {
    toggle.addEventListener("click", () => {
        nav.classList.toggle("open");
    });

    nav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            nav.classList.remove("open");
        });
    });
}

// 11. FLOATING PARTICLES
const particles = document.getElementById("particles");

if (particles && !particles.children.length) {
    for (let i = 0; i < 35; i++) {
        const particle = document.createElement("span");

        particle.className = "particle";
        particle.style.left = Math.random() * 100 + "%";
        particle.style.top = Math.random() * 100 + "%";
        particle.style.animationDuration = (12 + Math.random() * 20) + "s";
        particle.style.animationDelay = (-Math.random() * 20) + "s";

        particles.appendChild(particle);
    }
}

// 12. PROJECT CARD MOUSE TILT
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll("#projects .project").forEach(card => {
        card.addEventListener("mousemove", event => {
            const rect = card.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const rotateY = ((x / rect.width) - 0.5) * 5;
            const rotateX = ((0.5 - y / rect.height)) * 5;

            card.style.setProperty("--tilt-x", `${rotateX}deg`);
            card.style.setProperty("--tilt-y", `${rotateY}deg`);
        });

        card.addEventListener("mouseleave", () => {
            card.style.setProperty("--tilt-x", "0deg");
            card.style.setProperty("--tilt-y", "0deg");
        });
    });
}
