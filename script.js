function connect() {
    var searchTerm = document.getElementById("searchBox").value;

    var url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`;

    fetch(url)
    .then(res => res.json())
    .then(data => display(data));
}

function display(data) {
    var oldContent = document.getElementById("displayArea");
    oldContent.textContent = "";

    for (var i = 1; i <= data.meals.length; i++) {
        var newDiv = document.createElement("div");
        newDiv.classList.add("innerStyle", "col-md-6", "col-xl-4");

        newDiv.innerHTML = `
            <div class="card h-100 shadow-sm">
                <div class="card-body">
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
}