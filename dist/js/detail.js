const test = new URLSearchParams(window.location.search);
const id = test.get("id");

async function getProductDetail() {

  const response = await fetch(
    `https://fakestoreapi.com/products/${id}`
  );

  const p = await response.json();

  const container = document.getElementById("product-detail");

  function toRupiah(price) {
    return `Rp ${(price * 10000).toLocaleString("id-ID")}`;
  }

  container.innerHTML = `

    <div class="max-w-4xl mx-auto p-5">

      <img 
        src="${p.image}" 
        class="w-64 h-64 object-contain mx-auto"
      >

      <h1 class="text-2xl font-bold mt-4">
        ${p.title}
      </h1>

      <p class="text-lg mt-2">
        ⭐ ${p.rating.rate} / 5 (${p.rating.count} reviews)
      </p>

      <p class="text-gray-600 mt-2">
        ${p.description}
      </p>

      <p class="text-xl font-semibold mt-3">
        ${toRupiah(p.price)}
      </p>

      <div class="flex items-center gap-4 mt-4">

        <button 
          onclick="window.location.href='home.html'"
          class="bg-gray-200 px-4 py-2 rounded"
        >
          Kembali
        </button>

        <button 
          onclick="cart(
            ${p.id},
            '${p.title}',
            '${p.image}',
            ${p.price}
          )"
          class="bg-black text-white px-4 py-2 rounded flex items-center gap-2"
        >

          <iconify-icon 
            icon="mdi:cart"
            width="22">
          </iconify-icon>

        </button>

      </div>

      <h2 class="text-xl font-semibold mt-10 mb-4">
        Barang yang mungkin anda sukai
      </h2>

      <div 
        id="related-products"
        class="grid grid-cols-2 md:grid-cols-4 gap-4"
      ></div>

    </div>
  `;
}

function randomProduct(filteredProducts) {

  let hasil = [];

  for (let i = 0; i < 4; i++) {

    let random = Math.floor(
      Math.random() * filteredProducts.length
    );

    if (hasil.includes(random)) {

      i--;
      continue;

    }

    hasil.push(random);

  }

  return hasil;
}

function cart(id, title, image, price) {

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existing = cart.find(item => item.id === id);

  if (existing) {

    existing.qty += 1;

  } else {

    cart.push({
      id,
      title,
      image,
      price,
      qty: 1
    });

  }

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Produk masuk ke keranjang");
}

async function getRelatedProducts() {

  let response = await fetch(
    "https://fakestoreapi.com/products"
  );

  let products = await response.json();

  let container = document.getElementById("related-products");

  let filteredProducts = products.filter(p =>

    (p.category === "men's clothing" ||
     p.category === "women's clothing")

     && p.id !== Number(id)

  );

  container.innerHTML = "";

  let randomIndex = randomProduct(filteredProducts);

  randomIndex.forEach(i => {

    let p = filteredProducts[i];

    container.innerHTML += `

      <div class="bg-white rounded-2xl shadow p-4">

        <img 
          src="${p.image}"
          class="w-full h-40 object-contain"  
        >

        <h1 class="font-bold mt-3 line-clamp-2">
          ${p.title}
        </h1>

        <p class="mt-2 font-semibold">
          Rp ${(p.price * 10000).toLocaleString("id-ID")}
        </p>

        <div class="flex gap-3 mt-4">

          <a 
            href="detail.html?id=${p.id}"
            class="flex-1 bg-black text-white text-center py-2 rounded"
          >
            Detail
          </a>

          <button 
            onclick="cart(
              ${p.id},
              '${p.title}',
              '${p.image}',
              ${p.price}
            )"
            class="bg-gray-200 px-4 rounded flex items-center justify-center"
          >

            <iconify-icon 
              icon="mdi:cart-outline"
              width="22">
            </iconify-icon>

          </button>

        </div>

      </div>

    `;

  });

}

getProductDetail();

setTimeout(() => {
  getRelatedProducts();
}, 100);