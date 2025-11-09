let danielaImages = [
  "https://theatlanta100.com/wp-content/uploads/sites/348/2025/10/Daniela-Avanzini-Katseye.jpg",
  "https://pbs.twimg.com/media/G0_bEVOWkAAu2K2.jpg",
  "https://media.glamour.mx/photos/68cb6bc48113f1b1d6bacbed/4:3/w_2664,h_1998,c_limit/Daniela%20Avanzini.jpg",
  "https://www.famousbirthdays.com/headshots/daniela-avanzini-4.jpg",
  "https://i.dailymail.co.uk/1s/2025/09/05/22/101887707-0-image-m-25_1757107364168.jpg",
  "https://d1ef7ke0x2i9g8.cloudfront.net/Transformed-Assets/hongkongarticles/5696482/KATSEYE-x-Gap-5_c6333d3d3a9e8854c142c893fcac1264.webp",
  "https://junkee.com/_next/image?url=https%3A%2F%2Fpub-53d59440ab1844a49b8f207c97670e75.r2.dev%2F4_e42d6ebb05.png&w=1200&q=60",
  "https://64.media.tumblr.com/9648245e2cc2d3889c86fefdfa16929e/7708ab71562f6904-7b/s540x810/ad22deec64eee760ebb2d866e17a4d4993b4f7f3.jpg",
  "https://i.pinimg.com/474x/be/79/8e/be798e9069a0a8db1ee72bac37f67f13.jpg",
  "https://theblast.prod.media.wordpress.mattersmedia.io/brand-img/123/0x0/2025/11/07110713/Daniela-Avanzini.jpg?"
];

function replaceImages() {
  const images = document.querySelectorAll(
    `
    img:not([id*="avatar"]):not([src*="yt3.ggpht.com"]):not(.yt-spec-avatar-shape__image):not(.style-scope.ytd-topbar-menu-button-renderer):not(.yt-img-shadow)
  `
  );

  for (let img of images) {
    if (img && !img.dataset.danielaReplaced && img.src) {
      const index = Math.floor(Math.random() * danielaImages.length);
      img.src = danielaImages[index];
      img.dataset.danielaReplaced = "true";
    }
  }
}

setTimeout(replaceImages, 2000);

const observer = new MutationObserver(() => replaceImages());
observer.observe(document.body, { childList: true, subtree: true });
