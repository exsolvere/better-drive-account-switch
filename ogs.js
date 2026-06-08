// Boolean, makes sure the inteceptor only runs in Google Drive
const fromDrive = document.referrer.startsWith("https://drive.google.com/");

if (fromDrive) {
    // Listens for every click inside the ogs.google.com account switcher iframe
    document.addEventListener("click", (e) => {
        // Finds anchor tag
        const a = e.target.closest("a[data-email]");
        if (!a) return;

        // Stop browser’s normal behavior for the link and other click handlers from running after this one
        e.preventDefault();
        e.stopImmediatePropagation();

        // Sends account link to background.js
        chrome.runtime.sendMessage({
            href: a.href
        });
    }, true);
}