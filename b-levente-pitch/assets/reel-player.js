/* Shared muted-reel play/pause for b-levente pitch demos */
(function () {
  function sync(btn, video) {
    const playing = !video.paused && !video.ended;
    btn.dataset.state = playing ? "playing" : "paused";
    btn.setAttribute("aria-label", playing ? "Video pausieren" : "Video abspielen");
  }

  function wire(video, btn, opts) {
    if (!video || !btn) return;
    const autoplay = !opts || opts.autoplay !== false;
    const syncBtn = () => sync(btn, video);
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (video.paused) {
        // Pause sibling reels so only one plays
        document.querySelectorAll("[data-reel-player] video").forEach((other) => {
          if (other !== video) other.pause();
        });
        video.muted = true;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
    video.addEventListener("play", syncBtn);
    video.addEventListener("pause", syncBtn);
    video.addEventListener("ended", syncBtn);
    if (!autoplay) {
      video.pause();
      syncBtn();
      return;
    }
    const tryPlay = video.play();
    if (tryPlay && typeof tryPlay.then === "function") {
      tryPlay.then(syncBtn).catch(() => {
        video.pause();
        syncBtn();
      });
    } else {
      syncBtn();
    }
  }

  window.bleventeReelPlayer = { wire, sync };
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-reel-player]").forEach((wrap) => {
      const autoplay = wrap.getAttribute("data-reel-autoplay") !== "false";
      wire(wrap.querySelector("video"), wrap.querySelector(".vid-play"), { autoplay });
    });
  });
})();
