async function getProfile(){

  const username = document.getElementById("username").value;

  const url = `https://api.github.com/users/${username}`;

  const response = await fetch(url);

  const data = await response.json();

  if(data.message === "Not Found"){
    document.getElementById("profile").innerHTML = "<p>User not found</p>";
    return;
  }

  document.getElementById("profile").innerHTML = `
    <div class="card">
      <img src="${data.avatar_url}">
      <h3>${data.name || data.login}</h3>
      <p>${data.bio || "No bio available"}</p>

      <p>Followers: ${data.followers}</p>
      <p>Following: ${data.following}</p>
      <p>Repos: ${data.public_repos}</p>

      <a href="${data.html_url}" target="_blank">Visit Profile</a>
    </div>
  `;
}
