const VIDEO_WAIT_MS = 5000;

chrome.runtime.onMessage.addListener((message) => {
  if (message.type !== "close-media-viewer" || location.href === message.url) {
    return;
  }
  const handledVideos = new Set(document.querySelectorAll("video"));
  history.replaceState(null, "", message.url);
  window.dispatchEvent(new PopStateEvent("popstate", { state: null }));

  const observer = new MutationObserver(() => {
    for (const video of document.querySelectorAll("video")) {
      if (handledVideos.has(video)) {
        continue;
      }
      handledVideos.add(video);
      void video.play().catch(() => {});
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });
  setTimeout(() => observer.disconnect(), VIDEO_WAIT_MS);
});
