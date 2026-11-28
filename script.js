
function addmovie() {

    let name = document.getElementById("name").value.trim();
    let genre = document.getElementById("genre").value.trim();
    let lang = document.getElementById("lang").value.trim();
    let date = document.getElementById("date").value.trim();

    // Check empty fields
    if (name === "" || genre === "" || lang === "" || date === "") {
        alert("Please fill all the details");
        return;
    }

    // Create div
    let box = document.createElement("div");
    box.className = "movie";

    // Create headings
    let d1 = document.createElement("h3");
    d1.textContent = "Movie Name: " + name;

    let d2 = document.createElement("h3");
    d2.textContent = "Movie Genre: " + genre;

    let d3 = document.createElement("h3");
    d3.textContent = "Language: " + lang;

    let d4 = document.createElement("h3");
    d4.textContent = "Release Date: " + date;

    // Append data into box
    box.appendChild(d1);
    box.appendChild(d2);
    box.appendChild(d3);
    box.appendChild(d4);

    // Display movie
    document.getElementById("movieList").appendChild(box);

    // Clear input fields
    document.getElementById("name").value = "";
    document.getElementById("genre").value = "";
    document.getElementById("lang").value = "";
    document.getElementById("date").value = "";

}
