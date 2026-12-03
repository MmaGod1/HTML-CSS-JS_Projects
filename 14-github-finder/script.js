const searchInput = document.getElementById("search");
const searcBtn = document.getElementById("search-btn");
const profileContainer = document.getElementById("profile-container");
const profileName = document.getElementById("name");
const avatar = document.getElementById("avatar");
const userId = document.getElementById("id");
const bio = document.getElementById("bio");
const username = document.getElementById("username");
const userLocation = document.getElementById("location");
const joinedDate = document.getElementById("joined-date");
const profileLink = document.getElementById("profile-link");
const followers = document.getElementById("followers");
const followong = document.getElementById("following");

const BASE_URL = "https://api.github.com/users/"

searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter")
        fetchProfile();
});

searcBtn.addEventListener("click", fetchProfile);

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function displayProfile(user) {
    profileContainer.classList.remove("hidden")
    profileName.textContent = user.name || user.login;      
    username.textContent = `@${user.login}`;     
    userLocation.textContent = user.location || "Not specified";
    joinedDate.textContent = formatDate(user.created_at);

    avatar.setAttribute("src", user.avatar_url)
    profileLink.setAttribute("href", user.html_url);

    followers.textContent = user.followers;
    followong.textContent = user.following;
}

async function fetchProfile() {
    const user = searchInput.value.trim();

    if (!user)
        return;

    const response = await fetch(`${BASE_URL}${user}`);
    const data = await response.json();

    if (!data)
        return;

    try {
        console.log(data);

       displayProfile(data);

    } catch (error) {
        console.error(error);
    }
}

