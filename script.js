const movieGrid = document.getElementById('movie-grid');
const searchBar = document.getElementById('searchBar');
const modal = document.getElementById('videoModal');
const playerFrame = document.getElementById('playerFrame');
const movieTitle = document.getElementById('movieTitle');
const downloadBtn = document.getElementById('downloadBtn');

let allMovies = [];

// Data ဆွဲယူခြင်း
fetch('movies.json')
    .then(response => response.json())
    .then(data => {
        allMovies = data;
        displayMovies(allMovies);
    });

// Google Drive Link မှ ID ကို ဆွဲထုတ်သည့် Function
function getDriveId(url) {
    // ID သည် /d/ နှင့် /view ကြားတွင် ရှိသည်
    const match = url.match(/\/d\/(.+?)\//);
    return match ? match[1] : null;
}

function displayMovies(movies) {
    movieGrid.innerHTML = '';
    movies.forEach(movie => {
        const movieCard = document.createElement('div');
        movieCard.classList.add('movie-card');
        movieCard.innerHTML = `
            <img src="${movie.image}" alt="${movie.title}">
            <div class="movie-info">
                <h3>${movie.title}</h3>
            </div>
        `;
        movieCard.addEventListener('click', () => openPlayer(movie));
        movieGrid.appendChild(movieCard);
    });
}

searchBar.addEventListener('keyup', (e) => {
    const searchString = e.target.value.toLowerCase();
    const filteredMovies = allMovies.filter(movie => 
        movie.title.toLowerCase().includes(searchString)
    );
    displayMovies(filteredMovies);
});

function openPlayer(movie) {
    const fileId = getDriveId(movie.link);

    if (!fileId) {
        alert("Invalid Google Drive Link!");
        return;
    }

    modal.style.display = "block";
    movieTitle.innerText = movie.title.toUpperCase();
    
    // 1. ကြည့်ရန် Link (Preview Mode) - ဒါက 100% အလုပ်လုပ်ပါတယ်
    playerFrame.src = `https://drive.google.com/file/d/${fileId}/preview`;

    // 2. Download လုပ်ရန် Link (Direct Download)
    downloadBtn.href = `https://drive.google.com/uc?export=download&id=${fileId}`;
}

function closeModal() {
    modal.style.display = "none";
    playerFrame.src = ""; // Stop Video
}

window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}