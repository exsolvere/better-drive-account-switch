// Read the query parameter "authuser"
function getAccount(url) {
  return new URL(url).searchParams.get("authuser");
}

function switchDriveUrl(url, accountNum) {
  url = new URL(url);

  // Check if theres /u/x/ in the URL and updates the accountNum accordingly
  if (/\/drive\/u\/\d+(?=\/|$)/.test(url.pathname)) {
    url.pathname = url.pathname.replace(/\/drive\/u\/\d+(?=\/|$)/, `/drive/u/${accountNum}`);
  } else if (url.pathname.startsWith("/drive/")) {
    url.pathname = url.pathname.replace("/drive/", `/drive/u/${accountNum}/`);
  }

  return url.toString();
}

// Listen for messages from ogs.js
chrome.runtime.onMessage.addListener((msg) => {
  chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
    // If it's not Google Drive, stop
    if (!tab?.url?.startsWith("https://drive.google.com/")) return;

    const accountNum = getAccount(msg.href);

    // Update to the new link
    chrome.tabs.update(tab.id, {url: accountNum ? switchDriveUrl(tab.url, accountNum) : msg.href});
  });
});