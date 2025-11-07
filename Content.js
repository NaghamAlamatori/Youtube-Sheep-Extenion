// Local sheep image paths
const SheepImages = [
  chrome.runtime.getURL("images/sheep1.jpg"),
  chrome.runtime.getURL("images/sheep2.jpg"),
  chrome.runtime.getURL("images/sheep3.jpg"),
  chrome.runtime.getURL("images/sheep4.jpg"),
  chrome.runtime.getURL("images/sheep5.jpg"),
  chrome.runtime.getURL("images/sheep6.jpg"),
  chrome.runtime.getURL("images/sheep7.jpg"),
  chrome.runtime.getURL("images/sheep8.jpg"),
  chrome.runtime.getURL("images/sheep9.jpg")
];

// Function to replace all images
function replaceImages() {
  const imgs = document.querySelectorAll("img");
  imgs.forEach(img => {
    const index = Math.floor(Math.random() * SheepImages.length);
    img.src = SheepImages[index];
    img.srcset = ""; // YouTube uses srcset heavily, clear it
  });
}

// Watch for new content being added (for YouTube dynamic loading)
const observer = new MutationObserver(() => replaceImages());
observer.observe(document.body, { childList: true, subtree: true });

// Run once on initial load
replaceImages();
// Listen for messages from the background script