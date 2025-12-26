document.addEventListener("DOMContentLoaded", function () {
  console.log("Anniversary website loaded!");

  simulateLoading();
  initParticles();
  setupEventListeners();
  setupScrollAnimations();
  updateCountdown();
  setInterval(updateCountdown, 1000);
  setupVideo();

  setTimeout(() => {
    const title = document.querySelector("h1");
    title.classList.add("typewriter");
  }, 1000);
});

function simulateLoading() {
  let progress = 0;
  const loadingBar = document.getElementById("loadingBar");
  const loadingScreen = document.getElementById("loading");

  const interval = setInterval(() => {
    progress += Math.random() * 15 + 5;
    if (progress > 100) {
      progress = 100;
      clearInterval(interval);

      setTimeout(() => {
        loadingScreen.style.opacity = "0";
        loadingScreen.style.transition = "opacity 0.5s ease";
        setTimeout(() => {
          loadingScreen.style.display = "none";
          announceToScreenReader("Halaman anniversary telah dimuat sepenuhnya");
        }, 500);
      }, 300);
    }
    loadingBar.style.width = `${progress}%`;
    loadingBar.setAttribute("aria-valuenow", progress);
  }, 150);
}

function initParticles() {
  if (typeof particlesJS !== "undefined") {
    particlesJS("particles-js", {
      particles: {
        number: {
          value: window.innerWidth < 768 ? 60 : 100,
          density: { enable: true, value_area: 800 },
        },
        color: { value: ["#ec4899", "#f472b6", "#d946ef"] },
        shape: { type: ["circle", "triangle", "polygon"] },
        opacity: { value: 0.3, random: true },
        size: { value: 3, random: true },
        line_linked: { enable: false },
        move: {
          enable: true,
          speed: window.innerWidth < 768 ? 0.5 : 1,
          direction: "none",
          random: true,
          straight: false,
          out_mode: "out",
        },
      },
      interactivity: {
        detect_on: "canvas",
        events: {
          onhover: { enable: true, mode: "repulse" },
          onclick: { enable: true, mode: "push" },
          resize: true,
        },
      },
    });
  } else {
    console.warn(
      "Particles.js library tidak dimuat. Efek partikel tidak akan berjalan."
    );
  }

  const hearts = document.querySelectorAll(".floating-hearts i");
  hearts.forEach((heart, index) => {
    heart.style.animation = `floating ${3 + Math.random() * 2}s ease-in-out ${
      index * 0.5
    }s infinite`;
  });
}

function setupEventListeners() {
  document
    .getElementById("loveMessageBtn")
    .addEventListener("click", showRandomLoveMessage);

  document.getElementById("closeModal").addEventListener("click", function () {
    closeModal(document.getElementById("loveModal"));
  });

  document
    .getElementById("celebrationBtn")
    .addEventListener("click", function () {
      createConfetti(100);
      createRosePetals(30);
      playCelebrationSound();
      announceToScreenReader(
        "Celebration! Surat cinta digital akan segera dibuka"
      );
    });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeModal(document.getElementById("loveModal"));
    }
  });

  document.addEventListener("click", function (event) {
    const loveModal = document.getElementById("loveModal");
    if (event.target === loveModal) {
      closeModal(loveModal);
    }
  });
}

function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");

        if (entry.target.classList.contains("stagger-animation")) {
          const children = entry.target.children;
          for (let i = 0; i < children.length; i++) {
            setTimeout(() => {
              children[i].style.transitionDelay = `${i * 0.1}s`;
            }, 100);
          }
        }
      }
    });
  }, observerOptions);

  document
    .querySelectorAll(
      ".fade-in, .slide-in-left, .slide-in-right, .zoom-in, .stagger-animation"
    )
    .forEach((el) => {
      observer.observe(el);
    });
}

function updateCountdown() {
  const anniversaryDate = new Date("December 27, 2025 00:00:00").getTime();
  const now = new Date().getTime();
  const distance = anniversaryDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").innerHTML = days.toString().padStart(2, "0");
  document.getElementById("hours").innerHTML = hours
    .toString()
    .padStart(2, "0");
  document.getElementById("minutes").innerHTML = minutes
    .toString()
    .padStart(2, "0");
  document.getElementById("seconds").innerHTML = seconds
    .toString()
    .padStart(2, "0");

  if (distance < 0) {
    document.getElementById("countdown").innerHTML =
      '<div class="text-3xl md:text-4xl text-pink-600 dancing-font p-4">🎉 Selamat Anniversary Sayang! 🎉</div>';
    document
      .getElementById("countdown")
      .setAttribute("aria-label", "Selamat anniversary!");
  }
}

const loveMessages = [
  "Aku bersyukur setiap detik karena memiliki kamu dalam hidupku. Kamu adalah anugerah terindah yang pernah kuterima.",
  "Cintaku padamu tumbuh lebih kuat setiap hari. Seperti matahari yang selalu terbit, cintaku padamu tak pernah padam.",
  "Kamu adalah alasan di balik setiap senyumanku, setiap tawaku, setiap kebahagiaanku. Tanpamu, hidupku terasa hampa.",
  "Bersamamu, aku menemukan rumah yang sesungguhnya. Tempat dimana hatiku merasa paling tenang, paling damai, dan paling dicintai.",
  "Tak ada yang lebih indah daripada bangun setiap pagi dan tahu bahwa aku memiliki kamu dalam hidupku. Kamu adalah mimpi yang jadi kenyataan.",
  "Kamu adalah jawaban dari semua doaku, bahkan dari doa yang tak sempat kuucapkan. Tuhan tahu yang terbaik untukku, dan itu adalah kamu.",
  "Bersamamu, aku menemukan cinta sejati yang selama ini kucari tanpa tahu seperti apa rupanya. Sekarang aku tahu, cinta sejati itu adalah kamu.",
  "Cinta kita adalah cerita terindah yang pernah kutulis, dan aku tak sabar untuk melanjutkan bab-bab berikutnya. Bersamamu selamanya.",
  "Di dunia yang penuh dengan orang, aku memilih kamu. Dan di setiap kehidupan, aku akan selalu memilih kamu. Kamu adalah soulmate-ku.",
  "Kamu membuatku menjadi versi terbaik dari diriku sendiri. Terima kasih sudah ada untukku, mendukungku, dan mencintaiku apa adanya.",
];

function showRandomLoveMessage() {
  const randomIndex = Math.floor(Math.random() * loveMessages.length);
  const messageElement = document.getElementById("randomMessage");
  messageElement.textContent = loveMessages[randomIndex];
  openModal(document.getElementById("loveModal"));
  createRosePetals(20);
  announceToScreenReader(
    "Pesan cinta spesial telah ditampilkan: " +
      loveMessages[randomIndex].substring(0, 100) +
      "..."
  );
}

function setupVideo() {
  window.videoPlayer = document.getElementById("relationshipVideo");
  window.videoPlayer.setAttribute(
    "aria-label",
    "Video perjalanan hubungan selama 4 tahun"
  );
  window.videoPlayer.setAttribute("title", "Video Kenangan Kita");

  window.videoPlayer.addEventListener("error", function () {
    console.error("Video gagal dimuat");
    announceToScreenReader(
      "Video tidak dapat dimuat. Silakan coba lagi nanti."
    );
  });

  window.videoPlayer.addEventListener("play", function () {
    announceToScreenReader("Video perjalanan hubungan sedang diputar");
  });

  window.videoPlayer.addEventListener("pause", function () {
    announceToScreenReader("Video dijeda");
  });
}

function createConfetti(count = 150) {
  const colors = ["#ec4899", "#f472b6", "#d946ef", "#8b5cf6", "#3b82f6"];

  for (let i = 0; i < count; i++) {
    const confetti = document.createElement("div");
    confetti.className = "confetti";
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.top = "-10px";
    confetti.style.backgroundColor =
      colors[Math.floor(Math.random() * colors.length)];
    confetti.style.width = Math.random() * 10 + 5 + "px";
    confetti.style.height = Math.random() * 10 + 5 + "px";
    confetti.style.borderRadius = Math.random() > 0.5 ? "50%" : "0";
    confetti.style.transform = `rotate(${Math.random() * 360}deg)`;

    document.body.appendChild(confetti);

    const animation = confetti.animate(
      [
        { transform: `translate(0, 0) rotate(0deg)`, opacity: 1 },
        {
          transform: `translate(${Math.random() * 100 - 50}px, ${
            window.innerHeight
          }px) rotate(${Math.random() * 720}deg)`,
          opacity: 0,
        },
      ],
      {
        duration: Math.random() * 3000 + 2000,
        easing: "cubic-bezier(0.215, 0.61, 0.355, 1)",
      }
    );

    animation.onfinish = () => confetti.remove();
  }
}

function createRosePetals(count = 20) {
  for (let i = 0; i < count; i++) {
    const petal = document.createElement("div");
    petal.className = "rose-petal";
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.top = "-20px";
    petal.style.opacity = Math.random() * 0.5 + 0.3;
    petal.style.transform = `rotate(${Math.random() * 360}deg) scale(${
      Math.random() * 0.5 + 0.5
    })`;

    document.body.appendChild(petal);

    const animation = petal.animate(
      [
        {
          transform: `translate(0, 0) rotate(0deg)`,
          opacity: petal.style.opacity,
        },
        {
          transform: `translate(${Math.random() * 200 - 100}px, ${
            window.innerHeight
          }px) rotate(${Math.random() * 720}deg)`,
          opacity: 0,
        },
      ],
      {
        duration: Math.random() * 4000 + 3000,
        easing: "cubic-bezier(0.55, 0.085, 0.68, 0.53)",
      }
    );

    animation.onfinish = () => petal.remove();
  }
}

function playCelebrationSound() {
  try {
    const sound = new Audio(
      "sound_effect/mixkit-conference-audience-clapping-strongly-476.wav"
    );
    sound.volume = 0.3;
    sound.play().catch((e) => {
      console.log("Sound playback prevented:", e);
    });
  } catch (e) {
    console.log("Sound playback prevented:", e);
  }
}

function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      const focusable = section.querySelector(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable) {
        focusable.focus();
      }
    }, 500);
  }
}

let resizeTimer;
window.addEventListener("resize", function () {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(function () {
    if (window.pJSDom && window.pJSDom.length > 0) {
      window.pJSDom[0].pJS.fn.vendors.destroypJS();
      initParticles();
    }
  }, 250);
});

function openModal(modal) {
  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
  trapFocus(modal);
}

function closeModal(modal) {
  modal.classList.add("hidden");
  modal.setAttribute("aria-hidden", "true");
  const previousFocus = document.activeElement;
  if (previousFocus && previousFocus.tagName === "BUTTON") {
    previousFocus.focus();
  }
}

function trapFocus(modal) {
  const focusableElements = modal.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  const firstFocusableElement = focusableElements[0];
  const lastFocusableElement = focusableElements[focusableElements.length - 1];

  if (firstFocusableElement) {
    firstFocusableElement.focus();
  }

  modal.addEventListener("keydown", function (e) {
    if (e.key !== "Tab") return;

    if (e.shiftKey) {
      if (document.activeElement === firstFocusableElement) {
        lastFocusableElement.focus();
        e.preventDefault();
      }
    } else {
      if (document.activeElement === lastFocusableElement) {
        firstFocusableElement.focus();
        e.preventDefault();
      }
    }
  });
}

function announceToScreenReader(message) {
  const announcement = document.createElement("div");
  announcement.setAttribute("aria-live", "polite");
  announcement.setAttribute("aria-atomic", "true");
  announcement.style.position = "absolute";
  announcement.style.left = "-9999px";
  announcement.style.height = "1px";
  announcement.style.overflow = "hidden";
  announcement.textContent = message;

  document.body.appendChild(announcement);

  setTimeout(() => {
    document.body.removeChild(announcement);
  }, 1000);
}
