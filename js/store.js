// Dripdripooray Store Catalog — Updated Mockups & Printful Links Edition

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
      "assets/mockups/enochian-christmas-tarot-boxy-tee-black-male.webp",
      "assets/mockups/enochian-christmas-tarot-boxy-tee-white-female.webp"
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
      "assets/mockups/hark-the-herald-seraphim-boxy-tee-black-female.webp",
      "assets/mockups/hark-the-herald-seraphim-boxy-tee-white-male.webp"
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
      "assets/mockups/king-pina-halfdead-bred-boxy-tee-male.webp",
      "assets/mockups/king-pina-tee-female.webp"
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
      "assets/mockups/ribcage-lit-christmas-punk-boxy-tee-male.webp",
      "assets/mockups/black-ribcage-lit-christmas-punk-boxy-tee-female.webp"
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
      "assets/mockups/candy-cane-crossbones-portrait-boxy-tee-male.webp",
      "assets/mockups/candy-cane-crossbones-portrait-boxy-tee-female.webp"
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
      "assets/mockups/black-gilded-bone-damask-boxy-tee-female.webp",
      "assets/mockups/black-gilded-bone-damask-boxy-tee-male.webp",
      "assets/mockups/white-gilded-bone-damask-boxy-tee-male.webp",
      "assets/mockups/white-gilded-bone-damask-boxy-tee-female.webp"
    ],
    videoUrl: "",
    buyUrl: "https://dripdripooray.printful.me/product/holly-jolly-roger3-6afc9af7f3121"
  },
  {
    id: "tactical-tinsel-camo-boxy-tee",
    title: "Tactical Tinsel Camo — Christmas Punk Boxy Tee",
    collection: "Holly Jolly Roger",
    category: "holly-jolly",
    price: "From $11.05",
    description: "Holiday camouflage patterned with festive skulls, crossed bones, and ornaments for utility-ready street styling.",
    specs: [
      "Unisex Crew Neck Boxy T-Shirt",
      "Holiday Camo Graphic Print",
      "Direct-to-garment print via Printful"
    ],
    mockups: [
      "assets/mockups/tactical-tinsel-camo-boxy-tee-male.webp",
      "assets/mockups/white-tactical-tinsel-camo-boxy-tee-female.webp"
    ],
    videoUrl: "",
    buyUrl: "https://dripdripooray.printful.me/product/holly-jolly-roger4-6afc9af11bacb"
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
      "assets/mockups/old-school-sleigh-flash-boxy-tee-male.webp"
    ],
    videoUrl: "",
    buyUrl: "https://dripdripooray.printful.me/product/holly-jolly-roger5-6afc9af65252b"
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
      "assets/mockups/white-midnight-wreath-rebellion-boxy-tee-male.webp"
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
    id: "deck-the-skulls-1-boxy-tee",
    title: "Deck the Skulls (Edition 1) — Christmas Punk Boxy Tee",
    collection: "Holly Jolly Roger",
    category: "holly-jolly",
    price: "From $11.05",
    description: "Festive skull and crossbones repeat graphic built for heavyweight street rotation.",
    specs: [
      "Unisex Crew Neck Boxy T-Shirt",
      "Holiday Skull Repeat Print",
      "Direct-to-garment print via Printful"
    ],
    mockups: [
      "assets/mockups/deck-the-skulls-1-boxy-tee-female.webp",
      "assets/mockups/deck-the-skulls-1-boxy-tee-male.webp"
    ],
    videoUrl: "",
    buyUrl: "https://dripdripooray.printful.me/product/holly-jolly-roger7-6afc9ad625d09"
  },
  {
    id: "deck-the-skulls-2-boxy-tee",
    title: "Deck the Skulls (Edition 2) — Christmas Punk Boxy Tee",
    collection: "Holly Jolly Roger",
    category: "holly-jolly",
    price: "From $11.05",
    description: "Alternative colorway edition of the festive skull and crossbones repeat print.",
    specs: [
      "Unisex Crew Neck Boxy T-Shirt",
      "Holiday Skull Repeat Print",
      "Direct-to-garment print via Printful"
    ],
    mockups: [
      "assets/mockups/deck-the-skulls-2-boxy-tee-male.webp",
      "assets/mockups/deck-the-skulls-2-boxy-tee-female.webp"
    ],
    videoUrl: "",
    buyUrl: "https://dripdripooray.printful.me/product/holly-jolly-roger7"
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
      "assets/mockups/naughty-list-fair-isle-boxy-tee-male.webp",
      "assets/mockups/naughty-list-fair-isle-boxy-tee-female.webp"
    ],
    videoUrl: "",
    buyUrl: "https://dripdripooray.printful.me/product/holly-jolly-roger"
  },
  {
    id: "8-bit-krampus-knit-boxy-tee",
    title: "8-Bit Krampus Knit — Christmas Punk Boxy Tee",
    collection: "Holly Jolly Roger",
    category: "holly-jolly",
    price: "From $11.00",
    description: "Retro arcade pixel-art meets ugly-sweater rebellion—built for the single '8-Bit Krampus Knit'.",
    specs: [
      "Unisex Crew Neck Boxy T-Shirt",
      "Inspired by the single '8-Bit Krampus Knit'",
      "Direct-to-garment print via Printful"
    ],
    mockups: [
      "assets/mockups/8-bit-krampus-knit-boxy-tee-male.webp",
      "assets/mockups/8-bit-krampus-knit-boxy-tee-female.webp"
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
