document.addEventListener("DOMContentLoaded", () => { // ensures that the script runs only after the HTML document has fully loaded
    const apiKey = "3xSqgJpLWwH6TrvGtbLncImEmHbapVpRqXpijLbP";
    const apiUrl = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}`;

    fetch(apiUrl)
        .then(response => response.json()) //converts API response from json to js
        .then(data => { // retrieves HTML elements
            const imageElement = document.getElementById("image");
            const explanationElement = document.getElementById("explanation");

            if (data.media_type === "image") { //chks if retreived data has type img, else hidden
                imageElement.src = data.url;
                imageElement.alt = data.title;
            } else {
                imageElement.style.display = "none";
            }
            
            explanationElement.textContent = data.explanation; //gives NASA's explanation of the img
        })
        .catch(error => console.error("Error fetching NASA APOD:", error)); //logs error message to console
});