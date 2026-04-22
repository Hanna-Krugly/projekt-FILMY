// formularz/błędy
const form = document.getElementById('registrationForm');
const errorElement = document.getElementById('error-message');

//nasluchujemy na przycisk :zarejestruj sie"
form.addEventListener('submit', function(event) {
    //zatrzymanie wysyłania strony
    event.preventDefault();

    //pobieranie danych od użytkowika
    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    let messages = [];
    //WALIDACJA

    //Sprawdzenie długości nazwy
    if (username.length < 3) {
        messages.push('Nazwa użytkownika musi mieć co najmniej 3 znaki');
    }

    //Sprawdzenie poprawności wzoru e-maila
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        messages.push('Nieprawidłowy format e-maila');
    }

// Sprawdzenie długości (np. min. 8 znaków)
    if (password.length < 8) {
        messages.push('Hasło musi mieć co najmniej 8 znaków');
    }

    //  Sprawdzenie: litera, cyfra i znak specjalny (wyrażenie regularne)
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordRegex.test(password)) {
        messages.push('Hasło musi zawierać min. jedną literę, cyfrę i znak specjalny (@$!%*?&)');
    }

    if (password !== confirmPassword) {
        messages.push('Hasła nie są zgodne');
    }

    //Decyzja - czy są błedy?
    if (messages.length > 0) {
        //jeśli są błędy, pokazujemy je na czerowo
        errorElement.style.color = 'red';
        errorElement.innerHTML = messages.join('<br>');
    } else {
        //jeśli nie ma błędów, pokazujemy sukces
        errorElement.style.color = 'green';
        errorElement.innerHTML = 'Rejestracja udana!';

        //zapamietany formularz
        setTimeout(() => {
            document.getElementById('form-container').style.display = 'none';
            document.getElementById('movies-container').style.display = 'block';
            //wywoł. f. pobierania krajów
        }, 2000);
    }
});    



// api filmów OMDb
const apiKey = 'd142461c'; 

function fetchMovies() { 

    const movieInput = document.getElementById('movie-input');
    const searchBtn = document.getElementById('search-btn');
    const movieList = document.getElementById('movie-list');

    const title = movieInput.value;
    if (!title) return; // nie szukaj, jeśli puste

    const url = `https://www.omdbapi.com/?s=${title}&apikey=${apiKey}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.Response === "True") {
                movieList.innerHTML = ''; // czyścimy poprzednie wyniki
                data.Search.forEach(movie => {
                    const movieCard = `
                        <div class="movie-card" style="background: white; color: black; margin: 10px; padding: 10px; border-radius: 8px;">
                            <img src="${movie.Poster}" alt="${movie.Title}" style="width: 100%;">
                            <h3>${movie.Title}</h3>
                            <p>Rok: ${movie.Year}</p>
                        </div>
                    `;
                    movieList.innerHTML += movieCard;
                });
            } else {
                movieList.innerHTML = '<p>Nie znaleziono filmu :(</p>';
            }
        })
        .catch(err => console.error("Błąd API:", err));
}

// Nasłuchiwanie na przycisk "Szukaj"
document.addEventListener('click', function(event) {
    if (event.target && event.target.id === 'search-btn') {
        fetchMovies();
    }
});