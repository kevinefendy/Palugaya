let allProducts = [];

async function getProducts() {

  try {

    let response = await fetch("https://fakestoreapi.com/products");

      allProducts = (await response.json()).map(product => ({
      ...product,
      stock: Math.floor(Math.random() * 50) + 1
    }));

    renderProducts(allProducts);

  } catch (error) {

    console.log(error);

  }

}

function renderProducts(products) {

  let container = document.getElementById("products");

  container.innerHTML = "";

  // filter fashion cowok & cewek
  let filteredProducts = products.filter(p => 
    p.category === "men's clothing" ||
    p.category === "women's clothing"
  );

  filteredProducts.forEach(p => {


    container.innerHTML += `

      <div class="bg-white rounded-xl shadow-md hover:shadow-lg transition overflow-hidden">

        <img 
          src="${p.image}" 
          class="w-full h-52 object-contain bg-gray-100 p-5"
        >

        <div class="p-5">

          <span class="bg-black text-white text-xs px-3 py-1 rounded-full capitalize">
            ${p.category}
          </span>

          <h1 class="text-lg font-bold mt-3 line-clamp-2">
            ${p.title}
          </h1>

          <p class="text-yellow-500 mt-2">
            ⭐ ${p.rating.rate} (${p.rating.count})
          </p>

      

            <h2 class="text-2xl font-bold mt-3">
            Rp ${ (p.price * 10000).toLocaleString("id-ID") }
          </h2>


          <div class="flex gap-3 mt-5">

        <a 
          href="detail.html?id=${p.id}"
          class="bg-black text-white px-4 py-2 rounded"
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
            class="bg-gray-200 px-4 py-2 rounded flex items-center justify-center"
          >

            <iconify-icon 
              icon="mdi:cart-outline"
              width="22">
            </iconify-icon>

          </button>

        </div>

        </div>

      </div>

    `;

  });

}

function filterCategory(category, btn) {

  document.querySelectorAll(".filter-btn").forEach(b => {

    b.classList.remove("bg-black", "text-white");

    b.classList.add("bg-gray-200");

  });

  btn.classList.remove("bg-gray-200");

  btn.classList.add("bg-black", "text-white");

  if (category === "all") {

    renderProducts(allProducts);

    return;

  }

  let filtered = allProducts.filter(
    p => p.category === category
  );

  renderProducts(filtered);

}

function searchProducts() {

  let keyword = document
    .getElementById("search")
    .value
    .toLowerCase();

  let filtered = allProducts.filter(p =>
    p.title.toLowerCase().includes(keyword)
  );

  renderProducts(filtered);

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
getProducts();  