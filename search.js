function searchSite() {
    // 1. Grab whatever the user typed into the search box and make it lowercase
    let query = document.getElementById("searchInput").value.toLowerCase().trim();

    // 2. Warn the user if they clicked Search while the box is empty
    if (query === "") {
        alert("Please type a keyword to search (e.g., team, species, products, events, faq, help).");
        return;
    }

    // 3. Match keywords to all 10 pages on your website
    if (query.includes("home") || query.includes("index") || query.includes("must")) {
        window.location.href = "index.html";
    } else if (query.includes("about") || query.includes("zeraphor") || query.includes("video") || query.includes("vision")) {
        window.location.href = "about.html";
    } else if (query.includes("team") || query.includes("member") || query.includes("simon") || query.includes("steve") || query.includes("barbrah") || query.includes("jane") || query.includes("neerah") || query.includes("chair")) {
        window.location.href = "team.html";
    } else if (query.includes("specie") || query.includes("tree") || query.includes("mango") || query.includes("avocado") || query.includes("pawpaw")) {
        window.location.href = "species.html";
    } else if (query.includes("product") || query.includes("seedling") || query.includes("buy") || query.includes("price") || query.includes("bamboo") || query.includes("cypress")) {
        window.location.href = "products.html";
    } else if (query.includes("service") || query.includes("training") || query.includes("workshop") || query.includes("landscape")) {
        window.location.href = "services.html";
    } else if (query.includes("event") || query.includes("december") || query.includes("schedule") || query.includes("drive")) {
        window.location.href = "events.html";
    } else if (query.includes("faq") || query.includes("question") || query.includes("nursery")) {
        window.location.href = "faq.html";
    } else if (query.includes("help") || query.includes("guide") || query.includes("support")) {
        window.location.href = "help.html";
    } else if (query.includes("contact") || query.includes("register") || query.includes("join") || query.includes("volunteer")) {
        window.location.href = "contact.html";
    } else {
        alert("No matching page found for '" + query + "'. Try searching: team, species, products, services, events, faq, help, or register.");
    }
}

// Bonus: Allows pressing the "Enter" key inside the search box to trigger searchSite()
document.addEventListener("DOMContentLoaded", function () {
    const input = document.getElementById("searchInput");
    if (input) {
        input.addEventListener("keypress", function (event) {
            if (event.key === "Enter") {
                event.preventDefault();
                searchSite();
            }
        });
    }
});