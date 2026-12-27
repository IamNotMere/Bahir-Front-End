const orders = load("bahir_orders", []);
const text = o => [`Order ${o.ref}`, `Item: ${o.item} x${o.qty}`, o.url, o.notes, `Price each: ${o.price}`,
  `Name: ${o.name}`, `Phone: ${o.phone}`, `Address: ${o.address}, ${o.city}`,
  `Delivery: ${o.courier}`, `Payment: ${o.payment}`].filter(Boolean).join("\n");

$("#list").innerHTML = orders.map((o, i) => `<article class="summary">
  <h2>Ordered: ${esc(o.item)}</h2>
  <span>${esc(o.ref)}, ${esc(o.date)}. Quantity ${esc(o.qty)}. ${esc(o.courier)}.</span>
  <span>${payDetails(o.payment)}</span>
  <span><b>Send these details to Bahir so we receive your order.</b></span>
  <p><button data-i="${i}">Copy order details</button>
  ${BAHIR.telegram ? `<a class="btn" target="_blank" href="https://t.me/${esc(BAHIR.telegram)}">Open Telegram</a>` : ""}
  ${BAHIR.email ? `<a class="btn" href="mailto:${esc(BAHIR.email)}?subject=${esc(o.ref)}&body=${esc(encodeURIComponent(text(o)))}">Email order</a>` : ""}</p>
</article>`).join("") || `<p>No orders yet. <a href="index.html">See trending items</a>.</p>`;

$("#list").onclick = e => {
  const b = e.target.closest("button");
  if (b) navigator.clipboard.writeText(text(orders[b.dataset.i]))
    .then(() => b.textContent = "Copied", () => alert(text(orders[b.dataset.i])));
};
