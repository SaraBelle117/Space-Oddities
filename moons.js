// Moons js Page - Author: Griffin Volquartsen
document.addEventListener("DOMContentLoaded", () => {
  const moonName = document.getElementById("moon-name");
  const moonImage = document.getElementById("moon-image");
  const moonDescription = document.getElementById("moon-description");
  const moonFacts = document.getElementById("moon-facts");

  
  fetch("data.json")
    .then(response => response.json())
    .then(moons => {
      document.querySelectorAll(".moon-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const moonKey = btn.dataset.moon;
          const moon = moons[moonKey];

          // Update main display
          moonName.textContent = moon.name;
          moonImage.src = moon.image;
          moonImage.alt = moon.name;
          moonImage.classList.remove("d-none");
          moonDescription.textContent = moon.description;

          // Clear previous facts
          moonFacts.innerHTML = "";

          // Add new facts to table
          for (const [key, value] of Object.entries(moon.facts)) {
            const li = document.createElement("li");
            li.classList.add("list-group-item", "bg-dark", "text-light");
            li.innerHTML = `<strong>${key}:</strong> ${value}`;
            moonFacts.appendChild(li);
          }
        });
      });
    })
    .catch(error => console.error("Error loading data.json:", error));
});

