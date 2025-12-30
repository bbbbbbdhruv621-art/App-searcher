const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const resultsDiv = document.getElementById('results');

// Example app list
const apps = [
  { name: "Google", url: "https://www.google.com" },
  { name: "YouTube", url: "https://www.youtube.com" },
  { name: "Facebook", url: "https://www.facebook.com" },
  { name: "Twitter", url: "https://www.twitter.com" },
  { name: "Instagram", url: "https://www.instagram.com" },
  { name: "WhatsApp", url: "https://web.whatsapp.com" },
  { name: "LinkedIn", url: "https://www.linkedin.com" }
];

// Search function
function searchApps() {
  const query = searchInput.value.toLowerCase();
  resultsDiv.innerHTML = '';

  if(query === '') {
    resultsDiv.innerHTML = '<p>Type something to search...</p>';
    return;
  }

  const filteredApps = apps.filter(app => app.name.toLowerCase().includes(query));

  if(filteredApps.length === 0) {
    resultsDiv.innerHTML = '<p>No results found</p>';
    return;
  }

  filteredApps.forEach(app => {
    const div = document.createElement('div');
    div.className = 'result-item';
    div.innerHTML = `<a href="${app.url}" target="_blank">${app.name}</a>`;
    resultsDiv.appendChild(div);
  });
}

// Event listeners
searchBtn.addEventListener('click', searchApps);
searchInput.addEventListener('keypress', e => {
  if(e.key === 'Enter') searchApps();
});
