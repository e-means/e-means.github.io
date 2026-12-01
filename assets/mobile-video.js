/*! mobile-video.js: MIT License, Copyright (c) Meta Platforms, Inc. and affiliates. See https://github.com/e-means/e-means.github.io/blob/main/LICENSE */
/* mobile pass (2026-11-08): video overrides */
(function () {
  var video = document.querySelector(".em-video");
  if (!video) return;

  /* 1. Swann standalone: this site ships no 720p encode of the refreshed explainer, so phones keep the
     full-size refreshed file and nothing is switched (this also never reads a <source> src that a
     hosting media bridge may defer until playback). */

  /* 2. Turning a phone sideways while the video is playing (or paused part-way): bring the video into view,
     where the landscape layout sizes it to fit the screen height. */
  var mq = window.matchMedia("(orientation: landscape) and (max-height: 500px)");
  function onTurn() {
    if (!mq.matches || video.currentTime === 0) return;
    if (document.fullscreenElement || document.webkitFullscreenElement) return;
    setTimeout(function () { video.scrollIntoView({block: "start", behavior: "smooth"}); }, 250);
  }
  if (mq.addEventListener) mq.addEventListener("change", onTurn);
  else if (mq.addListener) mq.addListener(onTurn);
})();
