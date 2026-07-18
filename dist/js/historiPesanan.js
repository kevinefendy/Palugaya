const history =
  JSON.parse(localStorage.getItem("orderHistory")) || [];

const container =
  document.getElementById("history-container");

if (history.length === 0) {

  container.innerHTML = `
    <h1 class="text-2xl font-bold text-center">
      Belum Ada Pesanan
    </h1>
  `;

} else {

  history.forEach(order => {

    container.innerHTML += `

      <div class="bg-white p-5 rounded-xl shadow mb-5">

        <h1 class="font-bold mb-3">
          Tanggal: ${order.date}
        </h1>

        ${order.items.map(item => `

          <div class="flex gap-3 mb-3">

            <img
              src="${item.image}"
              class="w-20 h-20 object-contain"
            >

            <div>

              <h1>${item.title}</h1>

              <p>
                Qty: ${item.qty}
              </p>

            </div>

          </div>

        `).join("")}

        <h1 class="font-bold">
          Total: Rp ${(order.total * 10000).toLocaleString("id-ID")}
        </h1>

      </div>

    `;

  });

}