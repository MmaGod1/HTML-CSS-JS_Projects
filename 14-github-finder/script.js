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
const company = document.getElementById("company")
const errorContainer = document.getElementById("error-container");
const reposContainer = document.getElementById("repos-container")
const repos = document.getElementById("repos");
const blogContainer = document.getElementById("blog-container");
const blog = document.getElementById("blog");
const twitterContainer = document.getElementById("twitter-container");
const twitter = document.getElementById("twitter");

const BASE_URL = "https://api.github.com/users/";

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") fetchProfile();
});

searcBtn.addEventListener("click", fetchProfile);

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function showError() {
  errorContainer.classList.remove("hidden");
  profileContainer.classList.add("hidden");
}

function displayProfile(user) {
  profileContainer.classList.remove("hidden");
  profileName.textContent = user.name || user.login;
  username.textContent = `@${user.login}`;
  bio.textContent = user.bio || "No bio available";
  userLocation.textContent = user.location || "Not specified";
  joinedDate.textContent = formatDate(user.created_at);

  avatar.setAttribute("src", user.avatar_url);
  profileLink.setAttribute("href", user.html_url);

  followers.textContent = user.followers;
  followong.textContent = user.following;
  repos.textContent = user.public_repos;
  company.textContent = user.company || "Not specified";

  if (user.blog) {
    blog.textContent = user.blog;
    blog.href = user.blog.startsWith("http") ? user.blog : `https://${user.blog}`;
  } else {
    blog.textContent = "No website";
    blog.href = "#";
  }

  if (user.twitter_username) {
    twitter.textContent = `@${user.twitter_username}`;
    twitter.href = `https://twitter.com/${user.twitter_username}`;
  } else {
    twitter.textContent = "No Twitter";
    twitter.href = "#";
  }

  blogContainer.style.display = "flex";
  twitterContainer.style.display = "flex";
}

function displayRepos(repos) {
  if (repos.length === 0) {
    reposContainer.innerHTML =
      '<div class="no-repos">No repositories found</div>';
    return;
  }

  reposContainer.innerHTML = "";

  repos.forEach((repo) => {
    const repoCard = document.createElement("div");
    repoCard.className = "repo-card";

    const updatedAt = formatDate(repo.updated_at);

    repoCard.innerHTML = `
      <a href="${repo.html_url}" target="_blank" class="repo-name">
        <i class="fas fa-code-branch"></i> ${repo.name}
      </a>
      <p class="repo-description">${repo.description || "No description available"}</p>
      <div class="repo-meta">
        ${
          repo.language
            ? `
          <div class="repo-meta-item">
            <i class="fas fa-circle"></i> ${repo.language}
          </div>
        `
            : ""
        }
        <div class="repo-meta-item">
          <i class="fas fa-star"></i> ${repo.stargazers_count}
        </div>
        <div class="repo-meta-item">
          <i class="fas fa-code-fork"></i> ${repo.forks_count}
        </div>
        <div class="repo-meta-item">
          <i class="fas fa-history"></i> ${updatedAt}
        </div>
      </div>
    `;

    reposContainer.appendChild(repoCard);
  });
}

async function fetchRepos(reposUrl) {
  reposContainer.innerHTML =
    '<div class="loading-repos">Loading repositories...</div>';

  try {
    const response = await fetch(`${reposUrl}?per_page=6`);
    
    if (!response.ok)
      throw new Error("Failed to fetch repositories");

    const repos = await response.json();

    displayRepos(repos);
  } catch (error) {
    reposContainer.innerHTML = `<div class="no-repos">${error.message}</div>`;
  }
}

async function fetchProfile() {
  // Reset the UI
  profileContainer.classList.add("hidden");
  errorContainer.classList.add("hidden");

  const user = searchInput.value.trim();

  if (!user)
    return alert("Please enter a username");

  try {
    const response = await fetch(`${BASE_URL}${user}`);
   
    if (!response.ok) {
      throw new Error("User not found");
    }

    const data = await response.json();

    console.log(data);

    displayProfile(data);
    fetchRepos(data.repos_url);
  } catch (error) {
    console.error(error.message); 
    showError();
  }
}
