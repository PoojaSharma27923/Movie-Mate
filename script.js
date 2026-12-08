function recommendMovies() {
    const genre = document.getElementById("genre").value;
    const results = document.getElementById("results");

    const movies = {
        Romance: [
            { name: "The Notebook", rating: "7.8/10" },
            { name: "Titanic", rating: "7.9/10" },
            { name: "La La Land", rating: "8.0/10" }
        ],

        Action: [
            { name: "The Dark Knight", rating: "9.0/10" },
            { name: "Inception", rating: "8.8/10" },
            { name: "Gladiator", rating: "8.5/10" }
        ],

        Comedy: [
            { name: "The Hangover", rating: "7.7/10" },
            { name: "Home Alone", rating: "7.7/10" },
            { name: "3 Idiots", rating: "8.4/10" }
        ],

        Horror: [
            { name: "The Conjuring", rating: "7.5/10" },
            { name: "Get Out", rating: "7.8/10" },
            { name: "A Quiet Place", rating: "7.5/10" }
        ]
    };

    if (genre === "") {
        results.innerHTML = "<p>Please select a genre first!</p>";
        return;
    }

    results.innerHTML = `<h3>Recommended ${genre} Movies:</h3>`;

    movies[genre].forEach(movie => {
        results.innerHTML += `
            <div class="movie">
                <h4>${movie.name}</h4>
                <p>⭐ Rating: ${movie.rating}</p>
            </div>
        `;
    });
}