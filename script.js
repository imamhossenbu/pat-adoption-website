const category = document.getElementById('category');
const allPets = document.getElementById('allPets');

// Load category data
const loadCategory = () => {
    fetch('https://openapi.programming-hero.com/api/peddy/categories')
        .then(res => res.json())
        .then(data => displayCategories(data.categories))
}

// Display categories
const displayCategories = (categories) => {
    categories.forEach(item => {
        const div = document.createElement('div');
        div.innerHTML = `
            <div class="px-5 py-3 border flex items-center gap-2 justify-center rounded-lg">
                <img src="${item.category_icon}" alt="">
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
        .then(data => displayCards(data.pets))
}

// Display pet cards
const displayCards = (pets) => {
    pets.forEach(pet => {
        const div = document.createElement('div');
        div.innerHTML = `
            <div class="bg-white shadow-md p-3 border rounded-lg overflow-hidden">
                <img src="${pet.image}" alt="Pet Image" class="w-full h-40 rounded-lg object-cover">
                <div class="space-y-1 mt-5">
                    <h2 class="text-xl font-bold">${pet.pet_name}</h2>
                    <div class="flex items-center gap-2">
                        <img src="./images/bread.png" alt="">
                        <p>Breed: ${pet.breed}</p>
                    </div>
                    <div class="flex items-center gap-2">
                        <img src="./images/birth.png" alt="">
                        <p>Birth: ${pet.date_of_birth}</p>
                    </div>
                    <div class="flex items-center gap-2">
                        <img src="./images/gender.png" alt="">
                        <p>Gender: ${pet.gender}</p>
                    </div>
                    <div class="flex items-center gap-2 pb-3">
                        <img src="./images/price.png" alt="">
                        <p>Price: ${pet.price} $</p>
                    </div>
                    <div class="flex space-x-2 pt-5 border-t-2">
                        <button class="border px-4 py-2 rounded-md"><img src="./images/like.png"></button>
                        <button class="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">Adopt</button>
                        <button class="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">Details</button>
                    </div>
                </div>
            </div>
        `;
        allPets.append(div); 
    });
}

loadAll();    
loadCategory();   
