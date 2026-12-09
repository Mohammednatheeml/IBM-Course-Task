
// Add Recommendation Function

function addRecommendation() {

    // Get textarea value
    const textarea = document.getElementById("new-recommendation");

    const recommendationText = textarea.value.trim();


    // Check empty input
    if (recommendationText === "") {

        alert("Please enter a recommendation!");

        return;
    }


    // Create new recommendation element
    const newRecommendation = document.createElement("div");

    newRecommendation.className = "recommendation";

    newRecommendation.textContent = '"' + recommendationText + '"';


    // Add new recommendation to existing list
    const recommendationList = document.getElementById("recommendation-list");

    recommendationList.appendChild(newRecommendation);


    // Clear textarea
    textarea.value = "";


    // Display confirmation popup
    document.getElementById("popup").style.display = "block";

}


// Close Confirmation Popup

function closePopup() {

    document.getElementById("popup").style.display = "none";

}
