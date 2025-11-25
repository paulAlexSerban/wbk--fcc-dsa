// This file contains the creature data example from the JSON data structures section.

const creatureData = {
  "id": 1,
  "name": "pyrolynnx",
  "weight": 100,
  "height": 10,
  "types": [ { "name": "fire" }, { "name": "cat" } ],
  "stats": [
    { "name": "hp", "base_stat": 80 },
    { "name": "attack", "base_stat": 100 }
  ],
  "special": {
    "name": "Blaze",
    "description": "Boosts Fire-type moves when HP is low."
  }
};

// For demonstration purposes, you might want to export this:
// export { creatureData };
