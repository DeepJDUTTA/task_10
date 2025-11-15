document.getElementById("fetchBtn").addEventListener("click", () => {
    const id = document.getElementById("pokemonId").value;

    if (!id) {
        alert("Please enter a Pokémon ID!");
        return;
    }

    fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
        .then(response => response.json())
        .then(data => {
            displayPokemon(data);
        })
        .catch(error => {
            console.log("Error:", error);
        });
});

function displayPokemon(data) {
    const card = document.getElementById("pokemonCard");
    card.style.display = "block";

    card.innerHTML = `
        <h2>${data.name.toUpperCase()}</h2>
        <img src="${data.sprites.front_default}" alt="pokemon">
        <p><strong>Height:</strong> ${data.height}</p>
        <p><strong>Weight:</strong> ${data.weight}</p>
        <p><strong>Base Experience:</strong> ${data.base_experience}</p>
    `;
}
