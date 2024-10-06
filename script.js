// const categoryApi= ;

const category = document.getElementById('category');

const loadCategory = () => {
    fetch('https://openapi.programming-hero.com/api/peddy/categories')
        .then(res => res.json())
        .then(data => displayCategories(data.categories))

}


const displayCategories = (c) => {
    console.log(c);
    category.innerHTML = `
    <div class=" grid grid-cols-2 md:grid-cols-4 gap-5">
                <div class="px-5 py-3 border flex items-center gap-2 justify-center rounded-lg">
                    <img src="${c[1].category_icon}" alt="">
                    <h4 class='font-bold text-xl'>${c[1].category}s</h4>
                </div>
                <div class="px-5 py-3 border flex items-center gap-2 justify-center rounded-lg">
                    <img src="${c[0].category_icon}" alt="">
                    <h4 class='font-bold text-xl'>${c[0].category}s</h4>
                </div>
                <div class="px-5 py-3 border flex items-center gap-2 justify-center rounded-lg">
                    <img src="${c[2].category_icon}" alt="">
                    <h4 class='font-bold text-xl'>${c[2].category}s</h4>
                </div>
                <div class="px-5 py-3 border flex items-center gap-2 justify-center rounded-lg">
                    <img src="${c[3].category_icon}" alt="">
                    <h4 class='font-bold text-xl'>${c[3].category}s</h4>
                </div>
            </div>
    `
}
loadCategory();