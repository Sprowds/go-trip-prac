const galleryScrollBtn = document.querySelector(".gallery__list__button");
const gallery = document.querySelector(".gallery__list__show__inner");

let isRight = false;

galleryScrollBtn.addEventListener("click", () => {
  const windowWidth = window.innerWidth;
  console.log(windowWidth);
  if (isRight) {
    gallery.setAttribute("style", `transform: translateX(0);`);
    galleryScrollBtn.textContent = "<";

    isRight = false;
  } else {
    if (windowWidth > 1460) {
      gallery.setAttribute("style", `transform: translateX(${-130}px);`);
    } else {
      gallery.setAttribute(
        "style",
        `transform: translateX(-${130 + (1410 - windowWidth)}px);`
      );
    }
    galleryScrollBtn.textContent = ">";

    isRight = true;
  }
});
