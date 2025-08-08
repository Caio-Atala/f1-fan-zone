function showCuriosity() {
    const facts = [
      "Formula 1 began in 1950 with the British Grand Prix.",
      "An F1 car can accelerate from 0 to 100 km/h in about 2.6 seconds.",
      "Michael Schumacher and Lewis Hamilton both have 7 world titles.",
      "The Monaco Grand Prix is the most famous and traditional race.",
      "An F1 engine can rev up to 15,000 RPM.",
      "Teams spend over $100 million per season developing cars.",
      "Pit stops can be completed in under 2 seconds!"
    ];
  
    const curiosityEl = document.getElementById("curiosity-text");
    const randomIndex = Math.floor(Math.random() * facts.length);
  
    curiosityEl.innerText = facts[randomIndex];
  
    // Add color effect
    curiosityEl.classList.add("highlight");
  
    // Remove it after a short delay to allow repeat effects
    setTimeout(() => {
      curiosityEl.classList.remove("highlight");
    }, 500);
  }
  