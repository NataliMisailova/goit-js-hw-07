const categoriesList = document.querySelectorAll("#categories .item");
console.log(`Namber of categories: ${categoriesList.length}`);

categoriesList.forEach(item => {
    const categoryName = item.querySelector(`h2`).textContent;
    const ElementsCount = item.querySelectorAll(`li`).length;

    console.log(`Categories: ${categoryName}`);
    console.log(`Elements: ${ElementsCount}`);
    
    
})
