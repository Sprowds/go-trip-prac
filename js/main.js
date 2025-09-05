const galleryScrollBtn = document.querySelector(".gallery__list__button");
const gallery = document.querySelector(".gallery__list__show__inner");

const galleryWidthArray = Array.from(
  document.querySelectorAll(".gallery__list-item")
)
  .map((item) => {
    return item.clientWidth;
  })
  .map((item) => {
    return item + 30;
  });

let isRight = false;
let pressCount = 0;

galleryScrollBtn.addEventListener("click", () => {
  const windowWidth = window.innerWidth;

  if (windowWidth <= 1170) {
    if (isRight === true) {
      let translateValue = 0;
      for (let i = 0; i < galleryWidthArray.length; i++) {
        translateValue += galleryWidthArray[i];
      }
      for (let i = 0; i <= galleryWidthArray.length - pressCount; i++) {
        translateValue -= galleryWidthArray[i];
      }

      gallery.setAttribute(
        "style",
        `transform: translateX(-${translateValue}px);`
      );
      pressCount--;
      if (pressCount === 0) {
        galleryScrollBtn.textContent = "<";
        isRight = false;
      }
    } else {
      let translateValue = 0;
      for (let i = 0; i <= pressCount; i++) {
        translateValue += galleryWidthArray[i];
      }
      gallery.setAttribute(
        "style",
        `transform: translateX(-${translateValue}px);`
      );
      pressCount++;
      if (pressCount === galleryWidthArray.length - 1) {
        galleryScrollBtn.textContent = ">";
        isRight = true;
      }
    }
  } else {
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
  }
});
