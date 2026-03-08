let startTime = Date.now();

function updateTime() {
    let timeSpent = Math.floor((Date.now() - startTime) / 1000);
    chrome.storage.local.set({ browsingTime: timeSpent });
}

setInterval(updateTime, 1000);