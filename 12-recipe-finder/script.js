const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const errorContainer = document.getElementById("error-container");
const resultHeading = document.getElementById("result-heading");
const mealsContainer = document.querySelector(".meals-container");
const mealDetailsContent = document.querySelector(".meal-details-content");
const mealDetails = document.getElementById("meal-details");
const backBtn = document.getElementById("back-btn")


const BASE_URL = "https://www.themealdb.com/api/json/v1/1/";
const SEARCH_URL = `${BASE_URL}search.php?s=`;
const LOOKUP_URL = `${BASE_URL}lookup.php?i=`;

searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter")
        searchMeal();
});

searchBtn.addEventListener("click", searchMeal);

mealsContainer.addEventListener("click", (e) => handleClick(e));

backBtn.addEventListener("click", () => mealDetails.classList.add("hidden"));

function displayMeals(meals) {
    mealsContainer.innerHTML = ""

    // Loop through meals and create a card for each meal
    meals.forEach(meal => {
        mealsContainer.insertAdjacentHTML("beforeend",
            `<div class="meal" data-meal-id="${meal.idMeal}">
                <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                <div class="meal-info">
                    <h3 class="meal-title">${meal.strMeal}</h3>
                    ${meal.strCategory ? `<div class="meal-category">${meal.strCategory}</div>` : ""}
                </div>
            </div>
            `
        )        
    });
}

async function searchMeal() {
    const meals = searchInput.value.trim();

    // Handled the edge case
    if (!meals) {
        errorContainer.textContent = "Please search for a meal";
        errorContainer.classList.remove("hidden");
        return;
    }

    try {
        resultHeading.textContent = `Searching for "${meals}"...`;
        mealsContainer.innerHTML = "";
        errorContainer.classList.add("hidden")

        // Fetch meals from API
        // www.themealdb.com/api/json/v1/1/search.php?s=beans
        const result = await fetch(`${SEARCH_URL}${encodeURIComponent(meals)}`);
        const data = await result.json();

        console.log(data.meals);
        if (data.meals === null) {
            resultHeading.textContent = "";
            mealsContainer.innerHTML = "";
            errorContainer.textContent = `No recipe found for ${meals}`
        } else {
            resultHeading.textContent = `Search results for "${meals}":`;
            displayMeals(data.meals);1
            searchInput.value = "";
        }
    } catch (error) {
        errorContainer.textContent = "Something went wrong. Please try again later.";
        errorContainer.classList.remove("hidden");
        console.error(error);
    }
}

function displayMealsInfo(meal, ingredients) {
    mealDetailsContent.innerHTML = `
        <img src="${meal.strMealThumb}" alt="${meal.strMeal}" class="meal-details-img">

        <h2 class="meal-details-title">${meal.strMeal}</h2>

        <div class="meal-details-category">
            <span>${meal.strCategory || "Uncategorized"}</span>
        </div>

        <div class="meal-details-instructions">
            <h3>Instructions</h3>
            <p>${meal.strInstructions}</p>
        </div>

        <div class="meal-details-ingredients">
            <h3>Ingredients</h3>
            <ul class="ingredients-list">
                ${ingredients.map(item => `
                    <li>
                        <i class="fas fa-check-circle"></i>
                        ${item.measure} ${item.ingredient}
                    </li>
                `).join("")}
            </ul>
        </div>

        ${
            meal.strYoutube
                ? `
                    <a href="${meal.strYoutube}" target="_blank" class="youtube-link">
                        <i class="fab fa-youtube"></i> Watch Video
                    </a>
                `
                : ""
        }
    `;

    mealDetails.classList.remove("hidden");
    mealDetails.scrollIntoView({ behavior: "smooth" });
}

async function handleClick(e) {
    const mealCard = e.target.closest(".meal");

    if (!mealCard) return;

    const mealId = mealCard.getAttribute("data-meal-id");

    try {
        const result = await fetch(`${LOOKUP_URL}${mealId}`);
        const data = await result.json();
        const meal = data.meals[0];

        const ingredients = [];

        for (let i = 1; i <= 20; i++) {
            const ingredient = meal[`strIngredient${i}`];
            const measure = meal[`strMeasure${i}`];

            if (ingredient && ingredient.trim() !== "") {
                ingredients.push({
                    ingredient,
                    measure
                });
            }
        }

        console.log(meal);
        console.log(ingredients);
        
       displayMealsInfo(meal, ingredients);
    } catch (error) {
        console.error(error);
        errorContainer.textContent = "Could not load recipe details. Please try again later.";
        errorContainer.classList.remove("hidden");
    }
}