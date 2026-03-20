// ===== STICKY HEADER =====
const header = document.getElementById("header");
let lastScroll = 0;

window.addEventListener("scroll", () => {
  let currentScroll = window.pageYOffset;

  if (currentScroll > 100) {
    header.classList.add("active");

    if (currentScroll < lastScroll) {
      header.style.top = "0";
    } else {
      header.style.top = "-80px";
    }
  } else {
    header.classList.remove("active");
  }

  lastScroll = currentScroll;
});


// ===== FAQ TOGGLE =====
const questions = document.querySelectorAll(".question");

questions.forEach(q => {
  q.addEventListener("click", () => {
    const answer = q.nextElementSibling;

    answer.style.display =
      answer.style.display === "block" ? "none" : "block";
  });
});

// ===== CAROUSEL =====
const track = document.querySelector(".carousel-track");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let scrollAmount = 300;

nextBtn.addEventListener("click", () => {
  track.scrollBy({
    left: scrollAmount,
    behavior: "smooth"
  });
});

prevBtn.addEventListener("click", () => {
  track.scrollBy({
    left: -scrollAmount,
    behavior: "smooth"
  });
});


// ===== IMAGE ZOOM =====
const images = document.querySelectorAll(".carousel-item img");

images.forEach(img => {
  img.addEventListener("mousemove", (e) => {
    const rect = img.getBoundingClientRect();

    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    img.style.transformOrigin = `${x}% ${y}%`;
    img.style.transform = "scale(2)";
  });

  img.addEventListener("mouseleave", () => {
    img.style.transform = "scale(1)";
  });
});