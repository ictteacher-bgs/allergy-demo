
// Store the user's allergies
let allergies = [];

// Store selected food
let selectedFood = "";

// Store selected preparation
let selectedPreparation = "";

// Food menu and their allergens
let foods = [
    {
        name: "French Fries",
        allergens: []
    },
    {
        name: "Fried Chicken",
        allergens: ["Dairy", "Gluten"]
    },
    {
        name: "Fried Fish",
        allergens: ["Fish", "Gluten"]
    },
    {
        name: "Vegetable Nuggets",
        allergens: ["Gluten", "Dairy"]
    },
    {
        name: "Grilled Chicken",
        allergens: []
    },
    {
        name: "Steamed Vegetables",
        allergens: []
    },
    {
        name: "Vegetable Salad",
        allergens: []
    }
];

// Demo NFC card scanning
function scanCard() {

    // Demo card contains these allergies
    allergies = ["Peanuts", "Dairy"];

    document.getElementById("scanMessage").innerText =
        "NFC Card Scanned Successfully!";

    document.getElementById("allergyResult").innerText =
        allergies.join(", ");

    document.getElementById("scanPage").hidden = true;

    document.getElementById("allergyPage").hidden = false;
}

// Display safe food options
function showMenu() {

    let foodList = document.getElementById("foodList");

    foodList.innerHTML = "";

    let safeFoods = 0;

    for (let i = 0; i < foods.length; i++) {

        let safe = true;

        for (let j = 0; j < allergies.length; j++) {

            if (foods[i].allergens.includes(allergies[j])) {
                safe = false;
            }

        }

        if (safe) {

            let item = document.createElement("li");

            item.innerText = foods[i].name;

            foodList.appendChild(item);

            safeFoods++;
        }
    }

    document.getElementById("menuMessage").innerText =
        safeFoods + " food options passed the allergy filter.";

    document.getElementById("allergyPage").hidden = true;

    document.getElementById("menuPage").hidden = false;
}

// Check food before selection
function chooseFood(foodName) {

    let safe = false;

    for (let i = 0; i < foods.length; i++) {

        if (foods[i].name === foodName) {

            safe = true;

            for (let j = 0; j < allergies.length; j++) {

                if (foods[i].allergens.includes(allergies[j])) {
                    safe = false;
                }

            }

        }

    }

    if (safe) {

        selectedFood = foodName;

        document.getElementById("selectedFood").innerText =
            selectedFood;

        document.getElementById("menuPage").hidden = true;

        document.getElementById("preparationPage").hidden = false;

    } else {

        document.getElementById("foodMessage").innerText =
            "Sorry! This food may contain an allergen. Please choose another food.";

    }
}

// Choose food preparation
function choosePreparation(method) {

    selectedPreparation = method;

    document.getElementById("finalFood").innerText =
        selectedFood;

    document.getElementById("finalPreparation").innerText =
        "Preparation: " + selectedPreparation;

    document.getElementById("preparationPage").hidden = true;

    document.getElementById("finalPage").hidden = false;
}

// Ask for human assistance
function askHelp() {

    alert("A restaurant staff member will assist you. Please wait.");

}

// Restart the system
function restart() {

    selectedFood = "";

    selectedPreparation = "";

    allergies = [];

    document.getElementById("finalPage").hidden = true;

    document.getElementById("scanPage").hidden = false;

    document.getElementById("scanMessage").innerText =
        "Waiting for card...";

    document.getElementById("foodMessage").innerText = "";

}
