

function yesClick() {
  alert("Smile mil gayi 😌\nCoffee pakki ☕❤️");
}

document.addEventListener("mousemove", e => {
  const heart = document.createElement("div");
  heart.innerHTML = "❤️";
  heart.style.position = "absolute";
  heart.style.left = e.pageX + "px";
  heart.style.top = e.pageY + "px";
  heart.style.pointerEvents = "none";
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 800);
});

function startLove() {
  const music = document.getElementById("bgMusic");
  music.volume = 0.4; // soft romantic volume
  music.play();

  document.querySelector(".section").scrollIntoView({
    behavior: "smooth"
  });
}
