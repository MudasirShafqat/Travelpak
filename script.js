
const places = [
    { name: "Hunza Valley", group: "northern", province: "Gilgit-Baltistan", days: 5, duration: "5 Days / 4 Nights", season: "Apr - Oct", price: 28500, img: "./assets/gilgit-hunza-valley.jpg", text: "Witness Rakaposhi view point, cruise across turquoise Attabad Lake, and explore historic Baltit & Altit Forts surrounded by 7,000m peaks.", highlights: "Rakaposhi Viewpoint,Attabad Lake Boating,Baltit & Altit Forts,Passu Cones,Khunjerab Pass", rating: "4.9" },
    { name: "Skardu & Shangrila", group: "northern", province: "Gilgit-Baltistan", days: 6, duration: "6 Days / 5 Nights", season: "May - Oct", price: 34000, img: "./assets/gilgit-skardu.jpg", text: "Visit Upper Kachura Lake, Lower Kachura (Shangrila), Shigar Fort, and the vast alpine plains of Deosai National Park.", highlights: "Shangrila Resort,Upper Kachura Lake,Deosai Plains,Shigar Fort,Sarfaranga Cold Desert", rating: "4.9" },
    { name: "Swat & Kalam", group: "northern", province: "Khyber Pakhtunkhwa", days: 3, duration: "3 Days / 2 Nights", season: "All Year Round", price: 16500, img: "./assets/khyber-swat.jpg", text: "Enjoy chairlifts and zip-lining in Malam Jabba, riverside stays in Kalam, and scenic 4x4 jeep rides to Mahodand Lake.", highlights: "Malam Jabba Ski Resort,Kalam Forest,Mahodand Lake 4x4 Jeep Ride,Bahrain Riverside", rating: "4.8" },
    { name: "Lahore Heritage", group: "heritage", province: "Punjab", days: 2, duration: "2 Days / 1 Night", season: "Oct - Mar", price: 12000, img: "./assets/lahore.jpg", text: "Guided cultural walk through Badshahi Mosque, Lahore Fort, Wazir Khan Mosque, and an authentic Fort Road dinner.", highlights: "Badshahi Mosque,Lahore Fort (Shahi Qila),Wazir Khan Mosque,Wagah Border Ceremony,Food Street", rating: "4.8" },
    { name: "Hingol & Kund Malir", group: "coastal", province: "Balochistan", days: 2, duration: "2 Days / 1 Night", season: "Nov - Mar", price: 9500, img: "./assets/balochistan.jpg", text: "Drive along the scenic Makran Coastal Highway, see the Princess of Hope rock formation, and camp under the stars.", highlights: "Makran Coastal Highway,Kund Malir Beach,Princess of Hope,Buzi Pass,Stargazing & Beach Bonfire", rating: "4.7" },
    { name: "Fairy Meadows", group: "northern", province: "Gilgit-Baltistan", days: 5, duration: "5 Days / 4 Nights", season: "May - Sep", price: 31000, img: "./assets/gilgit-baltistan.jpg", text: "Experience a thrilling jeep track, stay in cozy wooden huts, and trek to Beyal Camp facing the 9th highest peak on Earth.", highlights: "Raikot Bridge Jeep Track,Wooden Cottages,Nanga Parbat Base View,Beyal Camp Trek", rating: "4.8" },
    { name: "Mohenjo-daro", group: "heritage", province: "Sindh", days: 2, duration: "2 Days / 1 Night", season: "Nov - Feb", price: 14000, img: "./assets/moenjodaro.jpg", text: "Walk through the ancient Indus Valley city in Larkana district.", highlights: "Great Bath,Stupa mound,Site museum", rating: "4.7" },
    { name: "Makli & Thatta", group: "heritage", province: "Sindh", days: 1, duration: "1 Day", season: "Nov - Feb", price: 6500, img: "./assets/thatta.jpg", text: "See the historic Makli necropolis and the Shah Jahan Mosque.", highlights: "Makli tombs,Shah Jahan Mosque", rating: "4.6" },
    { name: "Keenjhar Lake", group: "coastal", province: "Sindh", days: 1, duration: "1 Day", season: "Nov - Feb", price: 5500, img: "./assets/keenjhar lake.jpg", text: "Boating and a relaxed day at a large lake near Thatta.", highlights: "Boating,Noori Jam Tamachi shrine", rating: "4.5" },
    { name: "Ranikot Fort", group: "heritage", province: "Sindh", days: 2, duration: "2 Days / 1 Night", season: "Nov - Feb", price: 11000, img: "./assets/ranikot.jpg", text: "Explore the huge fort walls in the hills of Jamshoro district.", highlights: "Sann Gate,Fort walls,Mountain views", rating: "4.6" },
    { name: "Gorakh Hill", group: "northern", province: "Sindh", days: 2, duration: "2 Days / 1 Night", season: "Nov - Feb", price: 13500, img: "./assets/gorakhhill.jpg", text: "A cool hill station in the Kirthar range of Dadu district.", highlights: "Sunset point,Stargazing,Jeep ride", rating: "4.6" },
    { name: "Sukkur & Rohri", group: "heritage", province: "Sindh", days: 2, duration: "2 Days / 1 Night", season: "Nov - Feb", price: 10000, img: "./assets/suk&roh.jpg", text: "Visit the Indus riverside, its famous bridges and old landmarks.", highlights: "Lansdowne Bridge,Sukkur Barrage,Sadhu Bela", rating: "4.5" }
];

let group = "all";
let favs = [];
let selectedTrip = "";

function updateThemeButton() {
    const isDark = document.body.classList.contains("dark");
    const btn = document.getElementById("themeToggle");
    btn.textContent = isDark ? "Light" : "Dark";
    btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    btn.title = isDark ? "Switch to Light Mode (Sun)" : "Switch to Dark Mode (Moon)";
}

function toggleTheme() {
    const isDark = document.body.classList.toggle("dark");
    localStorage.setItem("travelpak_theme", isDark ? "dark" : "light");
    updateThemeButton();
}

if (localStorage.getItem("travelpak_theme") === "dark") {
    document.body.classList.add("dark");
}
updateThemeButton();

function showCards() {
    const text = document.getElementById("search").value.toLowerCase().trim();
    const sort = document.getElementById("sort").value;

    let list = [...places].filter(p =>
        (group === "all" || p.group === group) &&
        (p.name + " " + p.province).toLowerCase().includes(text)
    );

    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    if (sort === "az") list.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "za") list.sort((a, b) => b.name.localeCompare(a.name));
    if (sort === "days") list.sort((a, b) => a.days - b.days);
    if (sort === "featured") list.sort((a, b) => b.price - a.price);

    document.getElementById("count").innerHTML = `Showing <b>${list.length}</b> destinations ${group !== "all" ? `in <b>${group}</b>` : ""}`;

    document.getElementById("cards").innerHTML = list.map((p, i) => `
                <article class="card" style="animation-delay:${i * 40}ms">
                    <div class="card-media">
                        <img src="${p.img}" onerror="this.onerror=null;this.src='./assets/hero.jpg'" alt="${p.name}" loading="lazy">
                        <span class="badge">${p.group}</span>
                        ${p.price >= 38000 ? '<span class="badge gold">★ Featured</span>' : ''}
                        <button class="fav ${favs.includes(p.name) ? 'active' : ''}" onclick="toggleFav('${p.name}')">${favs.includes(p.name) ? '♥' : '♡'}</button>
                        <div class="media-bottom">
                            <span class="chip">📍 ${p.province}</span>
                            <span class="chip">🕒 ${p.duration}</span>
                            <span class="chip">🌤 Best: ${p.season}</span>
                        </div>
                    </div>
                    <div class="card-body">
                        <div class="meta">${p.province} • ${p.season}</div>
                        <h3>${p.name}</h3>
                        <p class="desc">${p.text}</p>
                        <div class="tags">${p.highlights.split(",").map(h => `<span>${h.trim()}</span>`).join("")}</div>
                        <div class="card-foot">
                            <div class="price">PKR ${p.price.toLocaleString()}<small> / person</small></div>
                            <div class="stars">★ ${p.rating}</div>
                        </div>
                        <div class="card-actions">
                            <button class="btn btn-outline" onclick="showPopup('${p.name}')">View Details</button>
                            <button class="btn btn-pine" onclick="book('${p.name}')">Book Now →</button>
                        </div>
                    </div>
                </article>
            `).join("");

    document.getElementById("noResults").hidden = list.length > 0;
}

function setGroup(newGroup, btn) {
    group = newGroup;
    document.querySelector(".filter.active").classList.remove("active");
    btn.classList.add("active");
    showCards();
}

function toggleFav(name) {
    favs = favs.includes(name) ? favs.filter(item => item !== name) : [...favs, name];
    showCards();
}

function showTotal() {
    const placeName = document.getElementById("place").value;
    const p = places.filter(x => x.name === placeName)[0];
    const extra = document.getElementById("city").value === "Karachi" && p.province !== "Sindh" ? 10000 : 0;
    const people = Math.max(1, Number(document.getElementById("people").value) || 1);
    const totalAmount = (p.price + extra) * people;

    document.getElementById("total").textContent =
        "Estimated total: PKR " + totalAmount.toLocaleString() +
        (extra ? " (includes PKR 10,000 per person from Karachi)" : "");
}

function book(name) {
    document.getElementById("place").value = name;
    showTotal();
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
}

function showPopup(name) {
    const p = places.filter(x => x.name === name)[0];
    selectedTrip = name;
    document.getElementById("popupMeta").textContent = p.province + " | " + p.duration + " | Best: " + p.season;
    document.getElementById("popupTitle").textContent = p.name;
    document.getElementById("popupText").textContent = p.text + " — Price: PKR " + p.price.toLocaleString() + " per person.";
    document.getElementById("popupList").innerHTML = p.highlights.split(",").map(h => "<li>" + h.trim() + "</li>").join("");
    document.getElementById("popup").showModal();
}

function resetFilters() {
    group = "all";
    document.getElementById("search").value = "";
    document.querySelectorAll(".filter").forEach((b, index) => b.classList.toggle("active", index === 0));
    showCards();
}

document.getElementById("search").addEventListener("input", showCards);
document.getElementById("sort").addEventListener("change", showCards);
document.getElementById("place").addEventListener("input", showTotal);
document.getElementById("city").addEventListener("input", showTotal);
document.getElementById("people").addEventListener("input", showTotal);

document.getElementById("closeButton").addEventListener("click", () => document.getElementById("popup").close());
document.getElementById("popupBook").addEventListener("click", () => {
    document.getElementById("popup").close();
    book(selectedTrip);
});

document.getElementById("menuBtn").addEventListener("click", () => document.getElementById("menu").classList.toggle("open"));

document.getElementById("bookingForm").addEventListener("submit", e => {
    e.preventDefault();
    document.getElementById("confirmation").textContent = "Shukriya, " + document.getElementById("fullName").value + "! This is a demo, so nothing was sent yet.";
});

document.getElementById("newsletter").addEventListener("submit", e => {
    e.preventDefault();
    document.getElementById("newsletterMessage").textContent = "Demo only: your email was not saved.";
});

document.getElementById("quickPeople").addEventListener("change", () => {
    document.getElementById("people").value = document.getElementById("quickPeople").value;
    showTotal();
});

document.getElementById("place").innerHTML = places.map(p => `<option value="${p.name}">${p.name}</option>`).join("");
showCards();
showTotal();