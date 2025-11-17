const drums = document.querySelectorAll(".s1 div");

// Click functionality
drums.forEach(drum => {
  const audio = drum.querySelector("audio");
  
  drum.addEventListener("click", () => {
    playSound(audio, drum);
  });
});

// Keyboard functionality
document.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();

  const keyMap = {
    "q": 0,
    "w": 1,
    "e": 2,
    "a": 3,
    "s": 4,
    "d": 5,
    "f": 6
  };

  const index = keyMap[key];
  
  if (index !== undefined) {
    const drum = drums[index];
    const audio = drum.querySelector("audio");
    playSound(audio, drum);
  }
});

function playSound(audio, drumElement) {
  // Reset audio to start
  audio.currentTime = 0;
  
  // Play the audio
  audio.play().catch(error => {
    console.error("Error playing audio:", error);
  });
  
  // Add active effect
  drumElement.classList.add("active-effect");
  
  // Remove active effect after animation
  setTimeout(() => {
    drumElement.classList.remove("active-effect");
  }, 150);
}

// Add visual feedback when keys are pressed
document.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  const keyMap = ["q", "w", "e", "a", "s", "d", "f"];
  
  if (keyMap.includes(key)) {
    // Highlight the corresponding key in the header
    const keyInfoElements = document.querySelectorAll(".keys-info span");
    const index = keyMap.indexOf(key);
    if (keyInfoElements[index]) {
      keyInfoElements[index].style.background = "#ffd700";
      keyInfoElements[index].style.transform = "scale(1.2)";
      
      setTimeout(() => {
        keyInfoElements[index].style.background = "rgba(255, 255, 255, 0.2)";
        keyInfoElements[index].style.transform = "scale(1)";
      }, 150);
    }
  }
});

// Prevent default behavior for drum kit keys
document.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  const keyMap = ["q", "w", "e", "a", "s", "d", "f"];
  
  if (keyMap.includes(key)) {
    event.preventDefault();
  }
});
