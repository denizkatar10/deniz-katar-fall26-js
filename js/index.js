document.addEventListener('DOMContentLoaded', () => {
    // Add the copyright notice to the footer.
    const footerElement = document.createElement('footer');
    document.body.appendChild(footerElement);

    const today = new Date();
    const thisYear = today.getFullYear();
    const footer = document.querySelector('footer');
    const copyright = document.createElement('p');
    copyright.innerHTML = `© Deniz Katar ${thisYear}`;
    footer.appendChild(copyright);

    // Build the skills list from the skills array.
    const skills = ['JavaScript', 'HTML', 'CSS', 'Java', 'Selenium', 'Git'];
    const skillsSection = document.querySelector('#Skills');
    const skillsList = skillsSection.querySelector('ul');

    for (let i = 0; i < skills.length; i++) {
        const skill = document.createElement('li');
        skill.innerText = skills[i];
        skillsList.appendChild(skill);
    }

    // Handle message submissions and removals.
    const messagesSection = document.querySelector('#messages');
    messagesSection.style.display = 'none';

    const messageForm = document.querySelector('[name="leave_message"]');
    messageForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const usersName = event.target.usersName.value;
        const usersEmail = event.target.usersEmail.value;
        const usersMessage = event.target.usersMessage.value;

        console.log(usersName, usersEmail, usersMessage);

        const messageSection = document.querySelector('#messages');
        const messageList = messageSection.querySelector('ul');

        const newMessage = document.createElement('li');
        newMessage.innerHTML = `<a href="mailto:${usersEmail}">${usersName}</a><span>${usersMessage}</span>`;

        const removeButton = document.createElement('button');
        removeButton.innerText = 'remove';
        removeButton.type = 'button';
        removeButton.addEventListener('click', () => {
            const entry = removeButton.parentNode;
            entry.remove();
            if (messageList.children.length === 0) {
                messageSection.style.display = 'none';
            }
        });

        newMessage.appendChild(removeButton);
        messageList.appendChild(newMessage);

        messageSection.style.display = 'block';

        messageForm.reset();
    });

    // Fetch GitHub repositories and display their names in the projects section.
    fetch('https://api.github.com/users/denizkatar10/repos')
        .then(response => {
            if (!response.ok) {
                throw new Error(`Request failed: ${response.status}`);
            }
            return response.json();
        })
        .then(repositories => {
            if (!Array.isArray(repositories)) {
                throw new Error('Unexpected response format');
            }

            const projectSection = document.querySelector('#Projects');
            const projectList = projectSection.querySelector('ul');

            for (let i = 0; i < repositories.length; i++) {
                const project = document.createElement('li');
                project.innerText = repositories[i].name;
                projectList.appendChild(project);
            }
        })
        .catch(error => {
            const projectSection = document.querySelector('#Projects');
            projectSection.innerHTML += `<p class="error">Could not load projects: ${error.message}</p>`;
        });
});
