var mealData;
var resultLimit;
function connect() {
    var searchTerm = document.getElementById("searchBox").value;
    resultLimit = parseInt(document.getElementById("resultCount").value);

    if (searchTerm == "" || isNaN(resultLimit) || resultLimit < 1) {
        alert("Please enter a meal name and a valid number.");
        return;
    }

    document.getElementById("displayArea").textContent = "";
    document.getElementById("showAllButton").hidden = true;
    document.getElementById("searchButton").disabled = true;
    document.getElementById("status").textContent = "Searching...";
    window.scrollTo(0, 0);

    var url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`;

    fetch(url)
    .then(res => res.json())
    .then(data => display(data))
    .catch(error => {
        document.getElementById("status").textContent = "Unable to load meals.";
        document.getElementById("searchButton").disabled = false;
    });
}

function display(data) {
    mealData = data;
    var oldContent = document.getElementById("displayArea");
    oldContent.textContent = "";
    document.getElementById("searchButton").disabled = false;


    if (data.meals == null || data.meals.length == 0) {
        document.getElementById("status").textContent = "No meals found.";
        return;
    }
    var count = resultLimit;
    if (count > data.meals.length) {
        count = data.meals.length;
    }

    for (var i = 1; i <= count; i++) {
        var newDiv = document.createElement("div");
        newDiv.classList.add("innerStyle", "col-md-6", "col-xl-4");

        newDiv.innerHTML = `
            <div class="card h-100 shadow-sm">
                <div class="card-body">
                    <h4>${data.meals[i-1].strMeal}</h4>
                    <p>
                        <b>Meal Name:</b> ${data.meals[i-1].strMeal}<br>
                        <b>Meal ID:</b> ${data.meals[i-1].idMeal}<br>
                        <b>Meal Title:</b> ${data.meals[i-1].strMeal}
                    </p>

                    <img class="img-fluid rounded mb-3"
                        src="${data.meals[i-1].strMealThumb}">

                    <h5>Cooking Instructions:</h5>
                    <p class="instructions">${data.meals[i-1].strInstructions}</p>
                </div>
            </div>`;

        oldContent.appendChild(newDiv);
    }

    document.getElementById("status").textContent = `Showing ${count} of ${data.meals.length} meals.`;
    document.getElementById("showAllButton").hidden = count == data.meals.length;

}
function showAll() {
    resultLimit = mealData.meals.length;
    display(mealData);
}