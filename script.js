let currentPokemonName = ""; 
let score = 0;
let hasGuessed = false;



async function startGame() {
    hasGuessed = false;

    try{
        const maxPokemonId = 151; // Hur många pokemon som ska existera (151 = bara gen1)
        const randomId = Math.floor(Math.random() * maxPokemonId) + 1;
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);

        if (!response.ok) {
            throw new Error("Could not fetch random Pokémon");
        }

        const data = await response.json();
        const pokemonSprite = data.sprites.front_default;
        const imgElement = document.getElementById("pokemonSprite");
        
        currentPokemonName = data.name.toLowerCase(); // Spara svaret i en variabel


        //Pokemon bilden
        imgElement.src = pokemonSprite;
        imgElement.style.display = "block";


        // Ta bort resultat eller gissning
        document.getElementById("pokemonName").value = "";
        document.getElementById("result").textContent = "";
    }
    catch(error){
        console.error(error);
    }
}


function submitGuess() {
    if (hasGuessed) return;

    const userGuess = document.getElementById("pokemonName").value.trim().toLowerCase();
    const resultElement = document.getElementById("result");


    
    if (!currentPokemonName) {
        resultElement.textContent = "Click 'Start New Game' to begin!";
        return;
    }

    hasGuessed = true;

    if (userGuess === currentPokemonName) {
        resultElement.textContent = "✅ Correct!";
        score++;
        document.getElementById("score").textContent = `Score: ${score}`

    } else {
        resultElement.textContent = `❌ Wrong! The correct answer was ${currentPokemonName}.`;
        score = 0;
        document.getElementById("score").textContent = `Score: ${score}`
    }

}