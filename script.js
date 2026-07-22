/* ==========================================================================
   PHOTO QUESTION DATASET (20 Items)
   ========================================================================== */
const questionsData = [
  {
    image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&auto=format&fit=crop",
    answers: ["dog", "puppy", "canine"],
    hint: "Man's best friend 🐶"
  },
  {
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&auto=format&fit=crop",
    answers: ["cat", "kitten", "feline"],
    hint: "Likes to meow and nap in the sun 🐱"
  },
  {
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&auto=format&fit=crop",
    answers: ["coffee", "coffee cup", "espresso", "latte"],
    hint: "A popular warm morning drink ☕"
  },
  {
    image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=600&auto=format&fit=crop",
    answers: ["car", "automobile", "vehicle"],
    hint: "Has four wheels and drives on roads 🚗"
  },
  {
    image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=600&auto=format&fit=crop",
    answers: ["pug", "dog"],
    hint: "A cute small dog breed with a wrinkly face 🐕"
  },
  {
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&auto=format&fit=crop",
    answers: ["camera", "polaroid"],
    hint: "Used for taking photographs 📸"
  },
  {
    image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=600&auto=format&fit=crop",
    answers: ["dog with sunglasses", "dog", "cool dog"],
    hint: "A very stylish pet wearing shades 😎"
  },
  {
    image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&auto=format&fit=crop",
    answers: ["cupcake", "muffin", "cake"],
    hint: "A sweet mini cake topped with frosting 🧁"
  },
  {
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop",
    answers: ["beach", "ocean", "sea", "sand"],
    hint: "Sandy shore with ocean waves 🏖️"
  },
  {
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop",
    answers: ["salad", "food", "healthy food"],
    hint: "A fresh bowl of leafy greens and veggies 🥗"
  },
  {
    image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=600&auto=format&fit=crop",
    answers: ["balloon", "balloons", "hot air balloon"],
    hint: "Filled with gas to float in the sky 🎈"
  },
  {
    image: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?w=600&auto=format&fit=crop",
    answers: ["supercar", "car", "sports car"],
    hint: "A very fast luxury vehicle 🏎️"
  },
  {
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&auto=format&fit=crop",
    answers: ["books", "book", "library"],
    hint: "Objects full of pages you read 📚"
  },
  {
    image: "https://images.unsplash.com/photo-1461354464878-ad92f4e26c21?w=600&auto=format&fit=crop",
    answers: ["pumpkin", "squash"],
    hint: "Popular bright orange autumn fruit 🎃"
  },
  {
    image: "https://images.unsplash.com/photo-1579613832111-ac7dfcc7723a?w=600&auto=format&fit=crop",
    answers: ["apple", "fruit"],
    hint: "A crisp red or green fruit 🍎"
  },
  {
    image: "https://images.unsplash.com/photo-1555685812-4b943f1cb0eb?w=600&auto=format&fit=crop",
    answers: ["pizza", "food"],
    hint: "Italian cheesy sliced delight 🍕"
  },
  {
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop",
    answers: ["circuit board", "motherboard", "chip", "technology"],
    hint: "Electronics component with microchips 💻"
  },
  {
    image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop",
    answers: ["aurora", "northern lights", "night sky"],
    hint: "Glow in the night sky in polar regions 🌌"
  },
  {
    image: "https://images.unsplash.com/photo-1519052537078-e6302a4968d4?w=600&auto=format&fit=crop",
    answers: ["cat", "kitty"],
    hint: "Cute fluffy pet sitting indoor 🐈"
  },
  {
    image: "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=600&auto=format&fit=crop",
    answers: ["cat", "feline"],
    hint: "Whiskered animal looking directly at you 🐾"
  }
];

/* ==========================================================================
   GAME STATE VARIABLES
   ========================================================================== */
let questions = [];
let currentQuestionIndex = 0;
let score = 0;
let audioContextStarted = false;

/* ==========================================================================
   DOM ELEMENTS
   ========================================================================== */
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const endScreen = document.getElementById("end-screen");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const submitBtn = document.getElementById("submit-btn");
const nextBtn = document.getElementById("next-btn");
const hintBtn = document.getElementById("hint-btn");

const photoDisplay = document.getElementById("photo-display");
const imageLoader = document.getElementById("image-loader");
const userInput = document.getElementById("user-input");
const hintBox = document.getElementById("hint-box");
const hintText = document.getElementById("hint-text");
const feedbackArea = document.getElementById("feedback-area");
const feedbackMessage = document.getElementById("feedback-message");

const progressText = document.getElementById("progress-text");
const scoreText = document.getElementById("score-text");
const finalScoreNum = document.getElementById("final-score-num");
const finalMessage = document.getElementById("final-message");

const bgMusic = document.getElementById("bg-music");
const musicToggleBtn = document.getElementById("music-toggle-btn");
const musicIcon = document.getElementById("music-icon");
const volumeSlider = document.getElementById("volume-slider");

/* ==========================================================================
   INITIALIZATION & EVENT LISTENERS
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  startBtn.addEventListener("click", () => {
    startAudio();
    startGame();
  });
  
  restartBtn.addEventListener("click", startGame);
  submitBtn.addEventListener("click", checkAnswer);
  nextBtn.addEventListener("click", handleNextQuestion);
  hintBtn.addEventListener("click", toggleHint);

  // Audio Events
  musicToggleBtn.addEventListener("click", toggleMusic);
  volumeSlider.addEventListener("input", (e) => {
    bgMusic.volume = e.target.value;
  });

  // Enable Enter key submission
  document.getElementById("guess-form").addEventListener("submit", (e) => {
    e.preventDefault();
    checkAnswer();
  });
});

/* ==========================================================================
   GAME ENGINE LOGIC
   ========================================================================== */
function startGame() {
  // Shuffle array using Fisher-Yates algorithm
  questions = [...questionsData].sort(() => Math.random() - 0.5);
  currentQuestionIndex = 0;
  score = 0;
  
  updateScoreUI();
  switchScreen(quizScreen);
  loadQuestion();
}

function loadQuestion() {
  resetQuestionUI();

  const currentQ = questions[currentQuestionIndex];

  // Update progress
  progressText.textContent = `Question ${currentQuestionIndex + 1} / ${questions.length}`;
  hintText.textContent = currentQ.hint;

  // Show loader and hide image until loaded
  imageLoader.classList.remove("hidden");
  photoDisplay.classList.add("hidden");

  // Load new image
  photoDisplay.src = currentQ.image;
  photoDisplay.onload = () => {
    imageLoader.classList.add("hidden");
    photoDisplay.classList.remove("hidden");
  };
}

function checkAnswer() {
  const userGuess = userInput.value.trim().toLowerCase();
  if (!userGuess) return;

  const currentQ = questions[currentQuestionIndex];
  const isCorrect = currentQ.answers.some(ans => ans.toLowerCase() === userGuess);

  // Lock input and submit button
  userInput.disabled = true;
  submitBtn.disabled = true;

  feedbackArea.classList.remove("hidden");

  if (isCorrect) {
    score++;
    animateScore();
    feedbackMessage.textContent = "✨ Correct! Awesome job!";
    feedbackMessage.className = "correct";
    triggerConfetti();
  } else {
    const mainAns = currentQ.answers[0].toUpperCase();
    feedbackMessage.textContent = `❌ Oops! The correct answer was "${mainAns}".`;
    feedbackMessage.className = "incorrect";
  }
}

function handleNextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    loadQuestion();
  } else {
    showEndScreen();
  }
}

function showEndScreen() {
  finalScoreNum.textContent = score;

  if (score === 20) {
    finalMessage.textContent = "🌟 Perfect Score! You're a Master!";
    triggerConfetti();
  } else if (score >= 12) {
    finalMessage.textContent = "🎉 Great job! You know your photos well!";
  } else {
    finalMessage.textContent = "👍 Good effort! Try again to get a higher score!";
  }

  switchScreen(endScreen);
}

/* ==========================================================================
   UI HELPER FUNCTIONS
   ========================================================================== */
function resetQuestionUI() {
  userInput.value = "";
  userInput.disabled = false;
  submitBtn.disabled = false;
  
  hintBox.classList.add("hidden");
  hintBtn.classList.remove("hidden");
  feedbackArea.classList.add("hidden");

  userInput.focus();
}

function toggleHint() {
  hintBox.classList.toggle("hidden");
  if (!hintBox.classList.contains("hidden")) {
    hintBtn.classList.add("hidden");
  }
}

function switchScreen(targetScreen) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });
  targetScreen.classList.add("active");
}

function updateScoreUI() {
  scoreText.textContent = score;
}

function animateScore() {
  scoreText.style.transform = "scale(1.4)";
  scoreText.style.transition = "transform 0.2s ease";
  updateScoreUI();
  setTimeout(() => {
    scoreText.style.transform = "scale(1)";
  }, 200);
}

/* ==========================================================================
   AUDIO SYSTEM
   ========================================================================== */
function startAudio() {
  if (!audioContextStarted) {
    bgMusic.volume = volumeSlider.value;
    bgMusic.play().then(() => {
      musicIcon.textContent = "🎶";
      audioContextStarted = true;
    }).catch(() => {
      // Auto-play blocked by browser
    });
  }
}

function toggleMusic() {
  if (bgMusic.paused) {
    bgMusic.play();
    musicIcon.textContent = "🎶";
  } else {
    bgMusic.pause();
    musicIcon.textContent = "🔇";
  }
}

/* ==========================================================================
   LIGHTWEIGHT CONFETTI SYSTEM
   ========================================================================== */
function triggerConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const colors = ["#a855f7", "#c084fc", "#e9d5ff", "#fef08a", "#10b981", "#3b82f6"];

  for (let i = 0; i < 80; i++) {
    particles.push({
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 12,
      vy: (Math.random() - 0.7) * 12,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rSpeed: (Math.random() - 0.5) * 10,
      opacity: 1
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let activeParticles = 0;

    particles.forEach(p => {
      if (p.opacity > 0) {
        activeParticles++;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.2; // Gravity effect
        p.opacity -= 0.015;
        p.rotation += p.rSpeed;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.opacity);
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      }
    });

    if (activeParticles > 0) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  animate();
}