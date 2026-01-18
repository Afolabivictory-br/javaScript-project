const btn = document.getElementById("btn");
const video = document.querySelector(".video-container");

btn.addEventListener("click", function () {
  if (!btn.classList.contains("pause")) {
    btn.classList.add("pause");
    btn.textContent = "play";
    video.pause();
  } else {
    btn.classList.remove("pause");
    btn.textContent = "pause";
    video.play();
  }
});
