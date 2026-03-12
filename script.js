const urlInput = document.getElementById('urlInput');
const goBtn = document.getElementById('goBtn');
const browserFrame = document.getElementById('browserFrame');
const refreshBtn = document.getElementById('refreshBtn');
const addBookmarkBtn = document.getElementById('addBookmarkBtn');
const bookmarkList = document.getElementById('bookmarkList');

// 1. Navigation Logic
function navigate() {
    let input = urlInput.value.trim();
    if (!input) return;

    // Check if it's a URL (contains a dot and no spaces)
    const isURL = input.includes('.') && !input.includes(' ');

    if (isURL) {
        if (!input.startsWith('http')) input = 'https://' + input;
        browserFrame.src = input;
    } else {
        // Fallback for Google (Opens in new tab to avoid frame-blocking)
        const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(input)}`;
        window.open(searchUrl, '_blank');
        urlInput.value = "";
    }
}

// 2. Bookmark Logic
addBookmarkBtn.addEventListener('click', () => {
    const currentUrl = urlInput.value || browserFrame.src;
    const name = prompt("Enter a name for this bookmark:", currentUrl);
    
    if (name) {
        const li = document.createElement('li');
        li.textContent = name;
        li.onclick = () => loadUrl(currentUrl);
        bookmarkList.appendChild(li);
    }
});

// Helper for Bookmarks
function loadUrl(url) {
    urlInput.value = url;
    browserFrame.src = url;
}

// 3. Event Listeners
goBtn.addEventListener('click', navigate);
urlInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') navigate(); });
refreshBtn.addEventListener('click', () => { browserFrame.src = browserFrame.src; });