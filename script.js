function recommendMovies() {
    const genre = document.getElementById("genre").value;
    const results = document.getElementById("results");

    const movies = {
        Romance: [
            {
                name: "The Notebook",
                rating: "7.8/10",
                image: "notebook.jpg"
            },
            {
                name: "Titanic",
                rating: "7.9/10",
                image: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg"
            },
            {
                name: "La La Land",
                rating: "8.0/10",
                image: "https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg"
            }
        ],

        Action: [
            {
                name: "The Dark Knight",
                rating: "9.0/10",
                image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
            },
            {
                name: "Inception",
                rating: "8.8/10",
                image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg"
            },
            {
                name: "Gladiator",
                rating: "8.5/10",
                image: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg"
            }
        ],

        Comedy: [
            {
                name: "The Hangover",
                rating: "7.7/10",
                image: "https://image.tmdb.org/t/p/w500/uluhlXubGu1VxU63X9VHCLWDAYP.jpg"
            },
            {
                name: "Home Alone",
                rating: "7.7/10",
                image: "https://image.tmdb.org/t/p/w500/onTSipZ8R3bliBdKfPtsDuHTdlL.jpg"
            },
            {
                name: "3 Idiots",
                rating: "8.4/10",
                image: "https://image.tmdb.org/t/p/w500/66A9MqXOyVFCssoloscw79z8Tew.jpg"
            }
        ],

        Horror: [
            {
                name: "The Conjuring",
                rating: "7.5/10",
                image: "https://image.tmdb.org/t/p/w500/wVYREutTvI2tmxr6ujrHT704wGF.jpg"
            },
            {
                name: "Get Out",
                rating: "7.8/10",
                image: "https://image.tmdb.org/t/p/w500/tFXcEccSQMf3lfhfXKSU9iRBpa3.jpg"
            },
            {
                name: "A Quiet Place",
                rating: "7.5/10",
                image: "https://image.tmdb.org/t/p/w500/nAU74GmpUk7t5iklEp3bufwDq4n.jpg"
            }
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
                <img src="${movie.image}" alt="${movie.name} poster">
                <h4>${movie.name}</h4>
                <p>⭐ Rating: ${movie.rating}</p>
            </div>
        `;
    });
}