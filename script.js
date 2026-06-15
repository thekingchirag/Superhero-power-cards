// Step 1: Create the Superhero class
class Superhero {
    // Step 2: Use a constructor to store superhero details
    constructor(name, realIdentity, primaryPower, powerLevel) {
        // Step 3: Apply the 'this' keyword to assign object values
        this.name = name;
        this.realIdentity = realIdentity;
        this.primaryPower = primaryPower;
        this.powerLevel = powerLevel; // A score out of 100
    }

    // Step 4: Create a class method to generate and return the HTML card layout
    createCardHTML() {
        return `
            <div class="hero-card">
                <h2 class="hero-name">${this.name}</h2>
                Alter Ego: ${this.realIdentity}</div>
                <span class="power-tag">✨ ${this.primaryPower}</span>
                
                <div class="power-label">
                    <span>Power Level:</span>
                    <span>${this.powerLevel}%</span>
                </div>
                <div class="power-bar-container">
                    <div class="power-bar" style="width: ${this.powerLevel}%"></div>
                </div>
            </div>
        `;
    }
}

// Step 5: Create multiple superhero objects using the 'new' keyword
const hero1 = new Superhero("Apex Nova", "Valerie Vance", "Cosmic Manipulation", 95);
const hero2 = new Superhero("Shadow Strike", "Marcus Cross", "Shadow Teleportation", 82);
const hero3 = new Superhero("Iron Pulse", "Dr. Alan Stark", "Cybernetic Exo-Armor", 88);
const hero4 = new Superhero("Aqua Siren", "Talia Marr", "Hydrokinesis & Sonic Cry", 79);

// Put all superhero instances into an array for easy processing
const superheroTeam = [hero1, hero2, hero3, hero4];

// Step 6: Select the HTML container and render each hero card by calling the class method
const container = document.getElementById("card-container");

superheroTeam.forEach(hero => {
    // Call the class method for each object and append it to the container
    container.innerHTML += hero.createCardHTML();
});
