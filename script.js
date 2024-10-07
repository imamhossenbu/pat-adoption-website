const category = document.getElementById('category');
const allPets = document.getElementById('allPets');

// Load category data
const loadCategory = () => {
    fetch('https://openapi.programming-hero.com/api/peddy/categories')
        .then(res => res.json())
        .then(data => displayCategories(data.categories))
}

// Function to show pets for the selected category
const showCategory = (categoryName) => {
    // Clear previous pets displayed
    allPets.innerHTML = '';

    // Add spinner immediately
    allPets.innerHTML = `
        <div class="text-center col-span-3 py-10">
            <i class="fas fa-spinner fa-pulse text-4xl"></i>
        </div>
    `;

    // Fetch pets for the selected category
    fetch(`https://openapi.programming-hero.com/api/peddy/category/${categoryName}`)
        .then(res => res.json())
        .then(data => {
            // After 3 seconds delay, check if data is available
            setTimeout(() => {
                allPets.innerHTML = ''; // Clear the spinner
                if (data.data.length === 0) {
                    // Show no data available message
                    allPets.innerHTML = `
                    <div class="bg-gray-100 border-2 py-10 rounded-lg col-span-3 text-center">
                        <div class="flex justify-center"><img src = "./images/error.webp" alt="No data available"></div>
                        <h1 class="font-extrabold text-2xl">No Information Available</h1>
                        <p class="text-sm mx-auto">It seems there are no pets available in this category at the moment.</p>
                    </div>`;
                } else {
                    // If pets are available, display them
                    displayCardsWithMessage(data.data);
                }
            }, 2000);  // Delay for 3 seconds before clearing the spinner and displaying results
        })
        .catch(error => console.log('Error fetching category pets:', error));
}

// Display categories
const displayCategories = (categories) => {
    categories.forEach(item => {
        const div = document.createElement('div');
        div.innerHTML = `
            <div onclick="showCategory('${item.category.toLowerCase()}')" class="px-5 py-3 border flex items-center gap-2 justify-center rounded-lg cursor-pointer">
                <img src="${item.category_icon}" alt="${item.category} icon">
                <h4 class="font-extrabold text-xl">${item.category}s</h4>
            </div>
        `;
        category.append(div);
    });
}

// Load all pets data
const loadAll = () => {
    fetch('https://openapi.programming-hero.com/api/peddy/pets')
        .then(res => res.json())
        .then(data => displayCardsWithMessage(data.pets))
        .catch(error => console.log('Error fetching all pets:', error));
}

// Function to display cards and inject a message in the middle
const displayCardsWithMessage = (pets) => {
    pets.forEach((pet) => {
        const div = document.createElement('div');
        div.innerHTML = `
            <div class="bg-white shadow-md p-3 border rounded-lg overflow-hidden">
                <img src="${pet.image}" alt="Pet Image" class="w-full h-40 rounded-lg object-cover">
                <div class="space-y-1 mt-5">
                    <h2 class="text-xl font-bold">${pet.pet_name}</h2>
                    <div class="flex items-center gap-2">
                        <img src="./images/breed.png" alt="">
                        <p>Breed: ${pet.breed ? pet.breed : 'N/A'}</p>
                    </div>
                    <div class="flex items-center gap-2">
                        <img src="./images/birth.png" alt="">
                        <p>Birth: ${pet.date_of_birth ? pet.date_of_birth : 'Birth not available'}</p>
                    </div>
                    <div class="flex items-center gap-2">
                        <img src="./images/gender.png" alt="">
                        <p>Gender: ${pet.gender ? pet.gender : 'Gender Unavailable'}</p>
                    </div>
                    <div class="flex items-center gap-2 pb-3">
                        <img src="./images/price.png" alt="">
                        <p>Price: ${pet.price ? pet.price : 'N/A'} $</p>
                    </div>
                    <div class="flex space-x-2 pt-5 border-t-2">
                        <button onclick="showCard()" class="border px-4 py-2 rounded-md"><img src="./images/like.png"></button>
                        <button class="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">Adopt</button>
                        <button class="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">Details</button>
                    </div>
                </div>
            </div>
        `;

        // Append card to pets container
        allPets.append(div);
    });
}

loadAll();  // Load all pets on initial page load
loadCategory();  // Load categories on initial page load
