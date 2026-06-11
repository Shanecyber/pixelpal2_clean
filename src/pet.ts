const cat = document.getElementById("cat") as HTMLElement | null;

function startRoaming(cat: HTMLElement) {
  function roam() {
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;

    const maxX = screenWidth - 180;
    const maxY = screenHeight - 220;

    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;

    cat.style.transition = "left 2.8s ease-in-out, top 2.8s ease-in-out";
    cat.style.left = `${newX}px`;
    cat.style.top = `${newY}px`;
  }

  roam();
  setInterval(roam, 5000);
}

window.addEventListener("DOMContentLoaded", () => {
  if (!cat) return;

  startRoaming(cat);

  cat.addEventListener("click", () => {
    cat.style.transition = "transform 0.2s ease-out";
    cat.style.transform = "translateY(-10px) scale(1.03)";
    setTimeout(() => {
      cat.style.transform = "";
    }, 200);
  });
});


