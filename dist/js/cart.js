const rupiah = n => `Rp ${(n * 10000).toLocaleString("id-ID")}`;

const getCart = () =>
  JSON.parse(localStorage.getItem("cart")) || [];

const saveCart = cart =>
  localStorage.setItem("cart", JSON.stringify(cart));

function renderCart() {

  let cart = getCart();
  let container = document.getElementById("cart-container");

  if (!cart.length) {

    container.innerHTML = `

    
      <h1 class="text-3xl font-bold text-center">
        Keranjang Kosong
      </h1>
    `;

    return;
  }

  let total = 0;

    
  container.innerHTML = cart.map((item, i) => {

    if (item.checked)
      total += item.price * item.qty;

    return `
      <div class="bg-white p-5 rounded-2xl shadow mb-5 flex items-center gap-5">

        <input 
          type="checkbox"
          ${item.checked ? "checked" : ""}
          onchange="check(${i})"
        >

        <img 
          src="${item.image}" 
          class="w-24 h-24 object-contain"
        >

        <div class="flex-1">

          <h1 class="font-bold">
            ${item.title}
          </h1>

          <p>${rupiah(item.price)}</p>

          <div class="flex gap-3 mt-3 items-center">

            <button onclick="minus(${i})">-</button>

            <span>${item.qty}</span>

            <button onclick="plus(${i})">+</button>

          </div>

          <p class="mt-2 font-semibold">
            ${rupiah(item.price * item.qty)}
          </p>

        </div>

        <button 
          onclick="hapus(${i})"
          class="bg-red-500 text-white px-3 py-2 rounded"
        >
          Hapus
        </button>

      </div>
    `;

  }).join("");

  container.innerHTML += `
      <div class="bg-white p-5 rounded-2xl shadow text-center">
      <h1 class="text-2xl font-bold">
        Total: ${rupiah(total)}
      </h1>

      <button 
        onclick="checkout(${total})"
        class="bg-black text-white px-5 py-3 rounded mt-4"
      >
        Checkout
      </button>

    </div>
  `;
}

function check(i) {

  let cart = getCart();

  cart[i].checked = !cart[i].checked;

  saveCart(cart);

  renderCart();
}

function plus(i) {

  let cart = getCart();

  cart[i].qty++;

  saveCart(cart);

  renderCart();
}

function minus(i) {

  let cart = getCart();

  if (cart[i].qty > 1)
    cart[i].qty--;

  saveCart(cart);

  renderCart();
}

function hapus(i) {

  let cart = getCart();

  cart.splice(i, 1);

  saveCart(cart);

  renderCart();
}

function checkout(total) {

  if (!total) {

    alert("Pilih produk dulu!");
    return;

  }

  let cart = getCart();

  let selectedItems =
    cart.filter(item => item.checked);

  let orderHistory =
    JSON.parse(
      localStorage.getItem("orderHistory")
    ) || [];

  orderHistory.push({

    id: Date.now(),

    date: new Date().toLocaleString("id-ID"),

    total: total,

    items: selectedItems

  });

  localStorage.setItem(
    "orderHistory",
    JSON.stringify(orderHistory)
  );

  let remainingCart =
    cart.filter(item => !item.checked);

  saveCart(remainingCart);

  alert("Checkout berhasil!");

  renderCart();

}

renderCart();