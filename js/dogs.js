const contentArea = document.querySelector('#content-area');
const sectionTitle = document.querySelector('#section-title');
const btnRandom = document.querySelector('#btn-random');
const btnBreeds = document.querySelector('#btn-breeds');

function showRandomPhoto() {
    sectionTitle.textContent = 'Random Dog Photo';
    contentArea.innerHTML = '<p class="loading">Loading...</p>';

    fetch('https://dog.ceo/api/breeds/image/random')
        .then(response => {
            if (!response.ok) {
                throw new Error(`Request failed: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            contentArea.innerHTML = '';

            const img = document.createElement('img');
            img.id = 'dog-photo';
            img.src = data.message;
            img.alt = 'A random dog';
            contentArea.appendChild(img);

            const refreshBtn = document.createElement('button');
            refreshBtn.id = 'refresh-btn';
            refreshBtn.textContent = 'Show Another';
            refreshBtn.addEventListener('click', showRandomPhoto);
            contentArea.appendChild(refreshBtn);
        })
        .catch(error => {
            contentArea.innerHTML = `<p class="error">Could not load photo: ${error.message}</p>`;
        });
}

function showBreedList() {
    sectionTitle.textContent = 'All Dog Breeds';
    contentArea.innerHTML = '<p class="loading">Loading...</p>';

    fetch('https://dog.ceo/api/breeds/list/all')
        .then(response => {
            if (!response.ok) {
                throw new Error(`Request failed: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            const breeds = Object.keys(data.message);

            contentArea.innerHTML = '';

            const list = document.createElement('ul');
            list.classList.add('breed-list');

            for (let i = 0; i < breeds.length; i++) {
                const item = document.createElement('li');
                item.textContent = breeds[i];
                list.appendChild(item);
            }

            contentArea.appendChild(list);
        })
        .catch(error => {
            contentArea.innerHTML = `<p class="error">Could not load breeds: ${error.message}</p>`;
        });
}

btnRandom.addEventListener('click', event => {
    event.preventDefault();
    btnRandom.classList.add('active');
    btnBreeds.classList.remove('active');
    showRandomPhoto();
});

btnBreeds.addEventListener('click', event => {
    event.preventDefault();
    btnBreeds.classList.add('active');
    btnRandom.classList.remove('active');
    showBreedList();
});

showRandomPhoto();
