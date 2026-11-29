// Dripdripooray Store Catalog — Final Aligned Edition
// Matched to your Printful links, storefront pricing, and mockup gallery.

const PRODUCTS = [
  {
    id: "enochian-christmas-tarot-boxy-tee",
    title: "Enochian Christmas Tarot Boxy Tee",
    collection: "Apocalypse of Christmas",
    category: "apocalypse",
    price: "From $14.00",
    description: "Six Major Arcana cards—The Starborn Wanderer, Celestial Magus, Keeper of Heavenly Mysteries, Queen of Creation, Keeper of Sacred Traditions, and Throne of Heaven—reimagined in Victorian gothic holiday detail on an oversized boxy silhouette.",
    specs: [
      "Unisex Crew Neck Boxy T-Shirt",
      "Available in Black & White",
      "Direct-to-garment archival print via Printful"
    ],
    mockups: [
      "assets/mockups/tarot-black.webp",
      "assets/mockups/tarot-white.webp"
    ],
    videoUrl: "",
    buyUrl: "https://dripdripooray.printful.me/product/enochian-christmas-tarot-boxy-tee"
  },
  {
    id: "hark-the-herald-seraphim-boxy-tee",
    title: "Hark the Herald Seraphim Boxy Tee",
    collection: "Apocalypse of Christmas",
    category: "apocalypse",
    price: "From $12.00",
    description: "A multi-winged celestial seraphim crowned in a Santa cap, draped in crimson ribbons, holly berries, and glass ornaments. Heavyweight streetwear drape with high-contrast detailing.",
    specs: [
      "Unisex Crew Neck Boxy T-Shirt",
      "Available in Black & White",
      "Direct-to-garment archival print via Printful"
    ],
    mockups: [
      "assets/mockups/seraphim-black.webp",
      "assets/mockups/seraphim-white.webp"
    ],
    videoUrl: "",
    buyUrl: "https://dripdripooray.printful.me/product/hark-the-herald-seraphim-boxy-tee"
  },
  {
    id: "king-pina-halfdead-bred-boxy-tee",
    title: "King Piña HalfDead Bred Tropical Christmas Boxy Tee",
    collection: "Half Dead Bred: The Archives",
    category: "series",
    price: "From $14.00",
    description: "Straight from the post-apocalyptic Brickell archives—a crowned tropical skull decked in candy canes, holly, and a Santa hat. Official wearable lore from the Half Dead Bred series.",
    specs: [
      "Unisex Crew Neck Boxy T-Shirt",
      "Official Series Capsule Piece",
      "Direct-to-garment print via Printful"
    ],
    mockups: [
      "assets/mockups/king-pina-tee.webp"
    ],
    videoUrl: "",
    buyUrl: "https://dripdripooray.printful.me/product/unisex-crew-neck-boxy-t-shirt-6b087b067e59c"
  },
  {
    id: "ribcage-lit-christmas-punk-boxy-tee",
    title: "Ribcage Lit — Christmas Punk Boxy Tee",
    collection: "Holly Jolly Roger",
    category: "holly-jolly",
    price: "From $14.00",
    description: "An anatomical golden ribcage wrapped in glowing multicolor string lights, candy canes, ornaments, and crimson bows—bringing punk edge to classic holiday decor.",
    specs: [
      "Unisex Crew Neck Boxy T-Shirt",
      "Heavyweight street-fashion cut",
      "Direct-to-garment print via Printful"
    ],
    mockups: [
      "assets/mockups/ribcage-lit-male.webp"
    ],
    videoUrl: "",
    buyUrl: "https://dripdripooray.printful.me/product/unisex-crew-neck-boxy-t-shirt"
  },
  {
    id: "candy-cane-crossbones-portrait-boxy-tee",
    title: "Candy Cane Crossbones Portrait — Christmas Punk Boxy Tee",
    collection: "Holly Jolly Roger",
    category: "holly-jolly",
    price: "From $11.05",
    description: "Framed in dark evergreen holly, a crimson-shaded skull in a Santa cap rests over crossed peppermint candy canes—a dark-holiday emblem built for heavyweight streetwear.",
    specs: [
      "Unisex Crew Neck Boxy T-Shirt",
      "Framing border artwork",
      "Direct-to-garment print via Printful"
    ],
    mockups: [
      "assets/mockups/candy-cane-portrait.webp"
    ],
    videoUrl: "",
    buyUrl: "https://dripdripooray.printful.me/product/holly-jolly-roger2-6afc9af99b49e"
  },
  {
    id: "gilded-bone-damask-boxy-tee",
    title: "Gilded Bone Damask — Christmas Punk Boxy Tee",
    collection: "Holly Jolly Roger",
    category: "holly-jolly",
    price: "From $11.05",
    description: "Ornate baroque gold skeletal filigree, skeletal hands, and glossy red baubles arranged in a repeating damask tapestry for bold holiday street style.",
    specs: [
      "Unisex Crew Neck Boxy T-Shirt",
      "Baroque Filigree & Ornament Print",
      "Direct-to-garment print via Printful"
    ],
    mockups: [
      "assets/mockups/ribcage-panel-male.webp",
      "assets/mockups/ribcage-ornament-female.webp",
      "assets/mockups/ribcage-ornament-male.webp"
    ],
    videoUrl: "",
    buyUrl: "https://dripdripooray.printful.me/product/holly-jolly-roger3-6afc9af7f3121"
  },
  {
    id: "old-school-sleigh-flash-boxy-tee",
    title: "Old-School Sleigh Flash — Christmas Punk Boxy Tee",
    collection: "Holly Jolly Roger",
    category: "holly-jolly",
    price: "From $11.05",
    description: "Traditional tattoo-flash pirate skulls wearing Santa hats, crossed bones, holly sprigs, and 'Holly Jolly Roger' scroll banners on vintage parchment.",
    specs: [
      "Unisex Crew Neck Boxy T-Shirt",
      "Tattoo-Flash Repeat Print",
      "Direct-to-garment print via Printful"
    ],
    mockups: [
      "assets/mockups/pirate-banner-female.webp"
    ],
    videoUrl: "",
    buyUrl: "https://dripdripooray.printful.me/product/holly-jolly-roger5-6afc9af65252b"
  },
  {
    id: "naughty-list-fair-isle-boxy-tee",
    title: "Naughty List Fair Isle — Christmas Punk Boxy Tee",
    collection: "Holly Jolly Roger",
    category: "holly-jolly",
    price: "From $14.00",
    description: "Traditional red, forest green, and cream Nordic knit bands subverted with Santa-hat pirate skulls, reindeer silhouettes, and candy cane borders.",
    specs: [
      "Unisex Crew Neck Boxy T-Shirt",
      "Nordic Knit Graphic Print",
      "Direct-to-garment print via Printful"
    ],
    mockups: [
      "assets/mockups/fair-isle-male.webp",
      "assets/mockups/fair-isle-female.webp"
    ],
    videoUrl: "",
    buyUrl: "https://dripdripooray.printful.me/product/holly-jolly-roger"
  },
  {
    id: "midnight-wreath-rebellion-boxy-tee",
    title: "Midnight Wreath Rebellion — Christmas Punk Boxy Tee",
    collection: "Holly Jolly Roger",
    category: "holly-jolly",
    price: "From $11.05",
    description: "Shadowy evergreen pine boughs, silver baubles, and weathered pirate skulls emerging from a nocturnal woodland camo—inspired by the single 'Midnight Wreath Rebellion'.",
    specs: [
      "Unisex Crew Neck Boxy T-Shirt",
      "Nocturnal Pine & Skull Camo",
      "Direct-to-garment print via Printful"
    ],
    mockups: [
      "assets/mockups/camo-male.webp",
      "assets/mockups/camo-female.webp"
    ],
    videoUrl: "",
    buyUrl: "https://dripdripooray.printful.me/product/holly-jolly-roger6-6afc9af2cbd72"
  },
  {
    id: "peppermint-mutiny-boxy-tee",
    title: "Peppermint Mutiny — Christmas Punk Boxy Tee",
    collection: "Holly Jolly Roger",
    category: "holly-jolly",
    price: "From $11.05",
    description: "Deep evergreen foliage packed with Santa-capped skulls, crossed bones, and candy cane accents—paired with both male and female street lookbook shots.",
    specs: [
      "Unisex Crew Neck Boxy T-Shirt",
      "Evergreen Skull & Candy Cane Pattern",
      "Direct-to-garment print via Printful"
    ],
    mockups: [
      "assets/mockups/peppermint-mutiny-male.webp",
      "assets/mockups/peppermint-mutiny-female.webp"
    ],
    videoUrl: "",
    buyUrl: "https://dripdripooray.printful.me/product/holly-jolly-roger7-6afc9aef97593"
  },
  {
    id: "8-bit-krampus-knit-boxy-tee",
    title: "8-Bit Krampus Knit — Christmas Punk Boxy Tee",
    collection: "Holly Jolly Roger",
    category: "holly-jolly",
    price: "From $11.00",
    description: "Retro arcade pixel-art meets ugly-sweater rebellion: rows of 8-bit Santa skulls, reindeer, and holly woven into a crisp street-ready graphic.",
    specs: [
      "Unisex Crew Neck Boxy T-Shirt",
      "Inspired by the single '8-Bit Krampus Knit'",
      "Direct-to-garment print via Printful"
    ],
    mockups: [
      "assets/mockups/fair-isle-female.webp"
    ],
    videoUrl: "",
    buyUrl: "https://dripdripooray.printful.me/product/holly-jolly-rogerv"
  }
];

const gridEl = document.getElementById("productGrid");
const modalEl = document.getElementById("productModal");
const stageViewer = document.getElementById("stageViewer");
const stageThumbs = document.getElementById("stageThumbs");

function renderProducts(filter = "all") {
  if (!gridEl) return;
  const items = filter === "all"
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === filter);

  gridEl.innerHTML = items.map(product => `
    <article class="product-card" data-id="${product.id}">
      <div class="card-media">
        <img src="${product.mockups[0]}" alt="${product.title}" loading="lazy" />
      </div>
      <div class="card-info">
        <div class="card-collection">${product.collection}</div>
        <h3 class="card-title">${product.title}</h3>
        <div class="card-price">${product.price}</div>
      </div>
    </article>
  `).join("");
}

function setStageMedia(src, altText = "") {
  stageViewer.innerHTML = `<img src="${src}" alt="${altText}" />`;
}

function openProductModal(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  document.getElementById("modalCollection").textContent = product.collection;
  document.getElementById("modalTitle").textContent = product.title;
  document.getElementById("modalPrice").textContent = product.price;
  document.getElementById("modalDesc").textContent = product.description;
  document.getElementById("modalBuyBtn").href = product.buyUrl;

  document.getElementById("modalSpecs").innerHTML = product.specs
    .map(spec => `<li>&bull; ${spec}</li>`)
    .join("");

  stageThumbs.innerHTML = product.mockups.map((imgSrc, idx) => `
    <button class="thumb-btn ${idx === 0 ? "active" : ""}" data-src="${imgSrc}">
      <img src="${imgSrc}" alt="Angle ${idx + 1}" />
    </button>
  `).join("");

  setStageMedia(product.mockups[0], product.title);

  modalEl.classList.add("open");
  modalEl.setAttribute("aria-hidden", "false");
}

function closeProductModal() {
  modalEl.classList.remove("open");
  modalEl.setAttribute("aria-hidden", "true");
  stageViewer.innerHTML = "";
}

if (gridEl) {
  gridEl.addEventListener("click", (e) => {
    const card = e.target.closest(".product-card");
    if (card) openProductModal(card.dataset.id);
  });
}

if (stageThumbs) {
  stageThumbs.addEventListener("click", (e) => {
    const btn = e.target.closest(".thumb-btn");
    if (!btn) return;
    document.querySelectorAll(".thumb-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    setStageMedia(btn.dataset.src);
  });
}

const filterBarEl = document.getElementById("filterBar");
if (filterBarEl) {
  filterBarEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts(btn.dataset.filter);
  });
}

const closeModalBtn = document.getElementById("closeModalBtn");
if (closeModalBtn) {
  closeModalBtn.addEventListener("click", closeProductModal);
}
if (modalEl) {
  modalEl.addEventListener("click", (e) => {
    if (e.target === modalEl) closeProductModal();
  });
}

renderProducts();
