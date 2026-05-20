// Знаходимо необхідні DOM-елементи
const getUsersBtn = document.getElementById('get-users-btn');
const loader = document.getElementById('loader');
const usersContainer = document.getElementById('users-container');
const errorMessage = document.getElementById('error-message');


getUsersBtn.addEventListener('click', async () => {
    
   
    usersContainer.innerHTML = '';
    errorMessage.textContent = '';
    errorMessage.classList.add('d-none');

    loader.classList.remove('d-none');

    try {
       
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        if (!response.ok) {
            throw new Error('Сервер повернув помилку');
        }
        const users = await response.json();


        users.forEach(user => {
          
            const card = document.createElement('div');
            card.classList.add('user-card');

        
            const nameElement = document.createElement('h3');
            nameElement.textContent = user.name;

        
            const emailElement = document.createElement('p');
            emailElement.textContent = `Email: ${user.email}`;

   
            const phoneElement = document.createElement('p');
            phoneElement.textContent = `Phone: ${user.phone}`;

            const companyElement = document.createElement('p');
            companyElement.textContent = `Company: ${user.company.name}`;

            card.append(nameElement, emailElement, phoneElement, companyElement);
            
  
            usersContainer.append(card);
        });

    } catch (error) {
   
        errorMessage.textContent = 'Failed to load users.';
        errorMessage.classList.remove('d-none');
        console.error('Помилка під час отримання даних:', error);
    } finally {
       
        loader.classList.add('d-none');
    }
});