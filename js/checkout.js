const params = new URLSearchParams(location.search);
const item = params.has("request")
  ? load("bahir_request", null)
  : PRODUCTS.find(p => p.id === Number(params.get("id")));
const me = load("bahir_me", {});
const options = list => list.map(x => `<option>${esc(x)}</option>`).join("");

if (!item) {
  $("#box").innerHTML = `<p>No item selected. <a href="index.html">See trending items</a> or <a href="request.html">request one</a>.</p>`;
} else {
  const price = item.price || "To be confirmed";
  const fixed = item.price && !item.price.includes("-");
  $("#box").innerHTML = `<div class="summary"><b>${esc(item.name)}</b><span>Item price: ${esc(price)}</span>
    ${item.url ? `<a href="${esc(item.url)}" target="_blank" rel="noopener">View the item link</a>` : ""}
    <small>Delivery fees are confirmed by Bahir and are not included.</small></div>
  <form id="order">
    <label>Quantity<input name="qty" type="number" min="1" value="1" required></label>
    <label>Full name<input name="name" required value="${esc(me.name)}"></label>
    <label>Phone<input name="phone" type="tel" required pattern="(\\+251|0)[79][0-9]{8}" title="09..., 07... or +251..." value="${esc(me.phone)}"></label>
    <label>City<input name="city" required value="${esc(me.city)}"></label>
    <label>Delivery address (sub-city, woreda, landmark)<textarea name="address" required>${esc(me.address)}</textarea></label>
    <label>Delivery service<select name="courier">${options(BAHIR.couriers)}</select></label>
    <label>Payment method<select name="payment">${options(BAHIR.payments)}</select></label>
    <p id="info" class="summary"></p>
    <button>Place order</button>
  </form>`;
  const form = $("#order");
  const info = () => {
    const m = form.payment.value;
    $("#info").innerHTML = payDetails(m) + (!fixed && !m.startsWith("Cash") ? " <b>Pay only after we confirm the final price.</b>" : "");
  };
  form.payment.onchange = info;
  info();
  form.onsubmit = e => {
    e.preventDefault();
    const order = { ...Object.fromEntries(new FormData(form)), ref: "BH-" + Date.now().toString(36).toUpperCase(),
      item: item.name, url: item.url || "", notes: item.notes || "", price, date: new Date().toLocaleDateString() };
    if (save("bahir_orders", [order, ...load("bahir_orders", [])])) location.href = "orders.html?new=" + order.ref;
    else alert("Could not save your order. Turn on browser storage and try again.");
  };
}
