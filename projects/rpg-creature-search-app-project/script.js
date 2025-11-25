const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");
const creatureDisplay = document.getElementById("creature-display");
const errorMessage = document.getElementById("error-message");
const loading = document.querySelector(".loading");

// Elements for creature data
const creatureName = document.getElementById("creature-name");
const creatureId = document.getElementById("creature-id");
const weight = document.getElementById("weight");
const height = document.getElementById("height");
const types = document.getElementById("types");
const hp = document.getElementById("hp");
const attack = document.getElementById("attack");
const defense = document.getElementById("defense");
const specialAttack = document.getElementById("special-attack");
const specialDefense = document.getElementById("special-defense");
const speed = document.getElementById("speed");
const creatureImg = document.getElementById("creature-img");
const specialAbility = document.getElementById("special-ability");
const specialName = document.getElementById("special-name");
const specialDescription = document.getElementById("special-description");

// Search function
function searchCreature() {
  const query = searchInput.value.trim();

  if (!query) {
    alert("Please enter a creature name or ID");
    return;
  }

  // Show loading, hide display and error
  loading.style.display = "block";
  creatureDisplay.style.display = "none";
  errorMessage.style.display = "none";

  // Fetch creature data
  fetch(
    `https://rpg-creature-api.freecodecamp.rocks/api/creature/${query.toLowerCase()}`
  )
    .then((response) => {
      if (!response.ok) {
        throw new Error("Creature not found");
      }
      return response.json();
    })
    .then((data) => {
      // Hide loading
      loading.style.display = "none";

      // Display creature data
      displayCreature(data);
    })
    .catch((error) => {
      // Hide loading
      loading.style.display = "none";

      // Show error
      if (error.message === "Creature not found") {
        alert("Creature not found");
      } else {
        errorMessage.textContent =
          "An error occurred while searching. Please try again.";
        errorMessage.style.display = "block";
        console.error("Search error:", error);
      }
    });
}

// Display creature data
function displayCreature(creature) {
  console.log("Creature data:", creature); // Debug log

  // Set basic info
  creatureName.textContent = creature.name
    ? creature.name.toUpperCase()
    : "UNKNOWN";
  creatureId.textContent = `#${creature.id || "?"}`;
  weight.textContent = creature.weight || "-";
  height.textContent = creature.height || "-";

  // Set stats from the stats array
  if (creature.stats && Array.isArray(creature.stats)) {
    creature.stats.forEach((stat) => {
      const statElement = document.getElementById(stat.name);
      if (statElement) {
        statElement.textContent = stat.base_stat || "-";
      }
    });
  }

  // Set types
  types.innerHTML = "";
  if (creature.types && Array.isArray(creature.types)) {
    creature.types.forEach((type) => {
      const typeElement = document.createElement("div");
      const typeName = type.name || "Unknown";
      typeElement.textContent = typeName.toUpperCase();
      typeElement.classList.add("type-badge", `type-${typeName.toLowerCase()}`);
      types.appendChild(typeElement);
    });
  }

  // Set special ability
  if (creature.special) {
    specialName.textContent = creature.special.name || "Special Ability";
    specialDescription.textContent =
      creature.special.description || "No description available";
    specialAbility.style.display = "block";
  } else {
    specialAbility.style.display = "none";
  }

  // Set image if available (using a placeholder since the API response doesn't include image_url)
  creatureImg.src =
    "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDE1MCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxNTAiIGhlaWdodD0iMTUwIiBmaWxsPSIjMjgyODM4Ii8+CjxwYXRoIGQ9Ik03NSA0MEw5MCA2MEg2MEw3NSA0MFoiIGZpbGw9IiM0YTQhNGEiLz4KPHBhdGggZD0iTTQ1IDkwSDEwNVYxMTBINDBWOTBWOTBaTTQ1IDkwVjcwTDYwIDUwTDkwIDkwSDQ1WiIgZmlsbD0iIzRhNGE2YSIvPgo8L3N2Zz4K";
  creatureImg.alt = creature.name || "Creature Image";

  // Show creature display
  creatureDisplay.style.display = "block";
}

// Event listeners
searchButton.addEventListener("click", searchCreature);

searchInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    searchCreature();
  }
});

// Add some example creatures for quick testing
console.log("Available test creatures: Pyrolynx (ID: 1), Aquoroc (ID: 2)");
