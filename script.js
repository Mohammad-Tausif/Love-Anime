document.addEventListener('DOMContentLoaded', () => {
    const animeListSection = document.getElementById('anime-list');
    const homeSection = document.getElementById('home');
    const animeContainer = document.getElementById('anime-container');
    const navLinks = document.querySelectorAll('nav ul li a');

    const animeDetailSection = document.getElementById('anime-detail');
    const backToListButton = document.getElementById('back-to-list');
    const detailTitle = document.getElementById('detail-title');
    const detailImage = document.getElementById('detail-image');
    const detailDescription = document.getElementById('detail-description');
    const episodeList = document.getElementById('episode-list');

    // Sample anime data with episodes
    const animeData = [
        {
            id: 1,
            title: "Naruto",
            image: "https://cdn.myanimelist.net/images/anime/13/17405.jpg",
            description: "A young ninja strives to become the strongest ninja and gain recognition.",
            episodes: [
                { number: 1, title: "Enter: Naruto Uzumaki!" },
                { number: 2, title: "My Name is Konohamaru!" },
                { number: 3, title: "Sasuke and Sakura: Friends or Foes?" }
            ]
        },
        {
            id: 2,
            title: "Attack on Titan",
            image: "https://cdn.myanimelist.net/images/anime/10/47347.jpg",
            description: "Humanity fights for survival against giant humanoid Titans.",
            episodes: [
                { number: 1, title: "To You, in 2000 Years: The Fall of Shiganshina, Part 1" },
                { number: 2, title: "That Day: The Fall of Shiganshina, Part 2" },
                { number: 3, title: "A Dim Light Amid Despair: Humanity's Comeback, Part 1" }
            ]
        },
        {
            id: 3,
            title: "My Hero Academia",
            image: "https://cdn.myanimelist.net/images/anime/10/78745.jpg",
            description: "A boy born without superpowers in a world where they are common.",
            episodes: [
                { number: 1, title: "Izuku Midoriya: Origin" },
                { number: 2, title: "What It Takes to Be a Hero" },
                { number: 3, title: "Roaring Muscles" }
            ]
        },
        {
            id: 4,
            title: "Demon Slayer",
            image: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg",
            description: "A boy becomes a demon slayer to save his sister and avenge his family.",
            episodes: [
                { number: 1, title: "Cruelty" },
                { number: 2, title: "Trainer Sakonji Urokodaki" },
                { number: 3, title: "Sabito and Makomo" }
            ]
        }
    ];

    // Function to render anime list
    function renderAnimeList() {
        animeContainer.innerHTML = '';
        animeData.forEach(anime => {
            const animeItem = document.createElement('div');
            animeItem.classList.add('anime-item');
            animeItem.innerHTML = `
                <img src="${anime.image}" alt="${anime.title}" />
                <h3>${anime.title}</h3>
            `;
            animeItem.addEventListener('click', () => {
                showAnimeDetail(anime);
            });
            animeContainer.appendChild(animeItem);
        });
    }

    // Function to show anime detail with episodes
    function showAnimeDetail(anime) {
        detailTitle.textContent = anime.title;
        detailImage.src = anime.image;
        detailImage.alt = anime.title;
        detailDescription.textContent = anime.description;

        episodeList.innerHTML = '';
        anime.episodes.forEach(ep => {
            const li = document.createElement('li');
            li.textContent = `Episode ${ep.number}: ${ep.title}`;
            episodeList.appendChild(li);
        });

        homeSection.classList.add('hidden');
        animeListSection.classList.add('hidden');
        animeDetailSection.classList.remove('hidden');
    }

    // Back button click handler
    backToListButton.addEventListener('click', () => {
        animeDetailSection.classList.add('hidden');
        animeListSection.classList.remove('hidden');
        homeSection.classList.add('hidden');

        navLinks.forEach(l => l.classList.remove('active'));
        document.querySelector('nav ul li a[href="#anime-list"]').classList.add('active');
    });

    // Navigation click handler
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('href').substring(1);

            if (target === 'home') {
                homeSection.classList.remove('hidden');
                animeListSection.classList.add('hidden');
                animeDetailSection.classList.add('hidden');
            } else if (target === 'anime-list') {
                renderAnimeList();
                homeSection.classList.add('hidden');
                animeListSection.classList.remove('hidden');
                animeDetailSection.classList.add('hidden');
            }

            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
});
