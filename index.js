const galleryItems = [
  {
    preview: "https://picsum.photos/id/1015/340/220",
    original: "https://picsum.photos/id/1015/1280/720",
    description: "Tulips",
  },
  {
    preview: "https://picsum.photos/id/1016/340/220",
    original: "https://picsum.photos/id/1016/1280/720",
    description: "Tree",
  },
  {
    preview: "https://picsum.photos/id/1020/340/220",
    original: "https://picsum.photos/id/1020/1280/720",
    description: "Aurora",
  },
  {
    preview: "https://picsum.photos/id/1024/340/220",
    original: "https://picsum.photos/id/1024/1280/720",
    description: "Avenue",
  },
  {
    preview: "https://picsum.photos/id/1039/340/220",
    original: "https://picsum.photos/id/1039/1280/720",
    description: "Road",
  },
  {
    preview: "https://picsum.photos/id/1043/340/220",
    original: "https://picsum.photos/id/1043/1280/720",
    description: "Landscape",
  },
  {
    preview: "https://picsum.photos/id/1050/340/220",
    original: "https://picsum.photos/id/1050/1280/720",
    description: "Mountain Lake",
  },
  {
    preview: "https://picsum.photos/id/1060/340/220",
    original: "https://picsum.photos/id/1060/1280/720",
    description: "Mountain Road",
  },
  {
    preview: "https://picsum.photos/id/1074/340/220",
    original: "https://picsum.photos/id/1074/1280/720",
    description: "Lighthouse",
  },
];

const indexImg = document.querySelector(".lightbox__image");
const jsLightbox = document.querySelector(".js-lightbox");
const url = document.querySelector(".js-gallery");
const lightboxOverlay = document.querySelector(".lightbox__overlay");
const rozmitka = galleryItems.map(({ preview, original, description }) => {
  return `<li class="gallery_item">
      <a
      class="gallery_link"
      href= "${original}"
      >
        <img 
        class="galllery_image"
        src="${preview}"
        data-source= "${original}"
        alt= "${description}"
        />
      </a>
    </li>`;
});
console.log(rozmitka);
const stroka = rozmitka.join(" ");
console.log(stroka);

url.insertAdjacentHTML("beforeend", stroka);

url.addEventListener("click", (event) => {
  event.preventDefault();
  if (event.target.nodeName === "IMG") {
    const bigImage = event.target.dataset.source;
    jsLightbox.classList.add("is-open");
    indexImg.src = bigImage;
  }
});

lightboxOverlay.addEventListener("click", (ebvent) => {
  jsLightbox.classList.remove("is-open");
});
