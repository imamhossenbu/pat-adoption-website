const category = document.getElementById('category');
const allPets = document.getElementById('allPets');
const image = document.getElementById('image');
const time = document.getElementById('time');

const sorting=()=>{


    allPets.innerHTML = `
    <div class="text-center col-span-3 py-10">
        <i class="fas fa-spinner fa-pulse text-4xl"></i>
    </div>
`;
    fetch('https://openapi.programming-hero.com/api/peddy/pets')
        .then(res => res.json())
        .then(data => {
            const allData = data.pets;

            allData.sort((a, b) => b.price - a.price);

            
            setTimeout(()=>{
                displayCardsWithMessage(allData);
            },2000)
        })
    }

// Load category data
const loadCategory = () => {
    fetch('https://openapi.programming-hero.com/api/peddy/categories')
        .then(res => res.json())
        .then(data => displayCategories(data.categories))
}

const showCategory = (categoryName,element) => {

    allPets.innerHTML = `
        <div class="text-center col-span-3 py-10">
            <i class="fas fa-spinner fa-pulse text-4xl"></i>
        </div>
    `;

    const buttons = document.querySelectorAll('.category-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
        element.classList.add('active');
    })


    fetch(`https://openapi.programming-hero.com/api/peddy/category/${categoryName}`)
        .then(res => res.json())
        .then(data => {
            setTimeout(() => {
                if (data.data.length === 0) {

                    allPets.innerHTML = `
                    <div class="bg-gray-100 border-2 py-10 rounded-lg col-span-3 text-center">
                        <div class="flex justify-center"><img src = "./images/error.webp" alt="No data available"></div>
                        <h1 class="font-extrabold text-2xl">No Information Available</h1>
                        <p class="text-sm w-[70%] mx-auto">It is a long established fact that a reader will be distracted by the readable content of a page when looking at 
                        its layout. The point of using Lorem Ipsum is that it has a. </p>
                    </div>`;
                } else {

                    displayCardsWithMessage(data.data);

                }
            }, 2000);
        })

}

// Display categories
const displayCategories = (categories) => {
    categories.forEach(item => {
        const div = document.createElement('div');
        div.innerHTML = `
            <div id='btn-${item.category}' onclick="showCategory('${item.category.toLowerCase()}',this)" class="px-5 py-3 border flex items-center gap-2 justify-center rounded-lg cursor-pointer category-btn">
                <img src="${item.category_icon}" alt="${item.category} icon">
                <h4 class="font-extrabold text-xl">${item.category}s</h4>
            </div>
        `;
        category.append(div);
    });
}

const loadAll = () => {
    fetch('https://openapi.programming-hero.com/api/peddy/pets')
        .then(res => res.json())
        .then(data => displayCardsWithMessage(data.pets));
}


const showCard = (petId) => {
    fetch(`https://openapi.programming-hero.com/api/peddy/pet/${petId}`)
        .then(res => res.json())
        .then(data => showCardImage(data.petData)
        )
}


const showDetails = (petId) => {

    const modal= document.getElementById('my_modal_1');
    const modalContent = document.getElementById('modal-content')

    fetch(`https://openapi.programming-hero.com/api/peddy/pet/${petId}`)
        .then(res => res.json())
        .then(data => {
            const pet = data.petData;
            modalContent.innerHTML =
            `
            <img src="${pet.image}" alt="Pet Image" class="w-full h-40 rounded-lg object-cover">
               
                <div class="space-y-1 mt-5">
                    <h2 class="text-xl font-bold">${pet.pet_name}</h2>
                <div class="grid grid-cols-1 sm:grid-cols-2 border-b-2">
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
                    <div class="flex items-center gap-2 pb-3">
                        <img src="./images/gender.png" alt="">
                        <p>Vaccinated_status: ${pet.vaccinated_status ? pet.vaccinated_status : 'N/A'} </p>
                    </div>
                </div>
                <h4 class="font-bold text-md">Details Information</h4>
                <p>${pet.pet_details}</p>
            `;
            modal.showModal();
        })
}





const showCardImage = (card) => {
    image.innerHTML += `
        <div>
                        <img class='rounded-lg' src="${card.image}" alt="">
                    </div>
    `
}



const showAdopt = (element) => {

    element.innerText = 'Adopted';
    element.setAttribute('disabled', true); 

    const modal = document.getElementById('my_modal_4');
    let count = parseInt(time.innerText);

    modal.showModal(); 

    const id = setInterval(() => {
        time.innerText = count--;
        console.log(count);
        if (count < 0) {
            clearInterval(id);     
            modal.close();         
            time.innerText = 3;    
        }
    },1000); 
};





const displayCardsWithMessage = (pets) => {


    allPets.innerHTML = '';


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
                        <button onclick="showCard(${pet.petId})" class="border px-4 py-2 rounded-md hover:bg-gray-200"><img src="./images/like.png"></button>
                        <button id="adoptBtn" onclick="showAdopt(this)" class="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">Adopt</button>
                        <button onclick="showDetails(${pet.petId})" class="bg-orange-500 text-white px-3 py-1 rounded hover:bg-orange-600">Details</button>
                    </div>
                </div>
            </div>
        `;


        allPets.append(div);
    });
}

loadAll();  
loadCategory();  
