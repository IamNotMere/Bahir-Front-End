function draw(q = "") {
  const found = PRODUCTS.filter(p => p.name.toLowerCase().includes(q.toLowerCase()));
  $("#grid").innerHTML = found.map(p => `<a class="card" href="checkout.html?id=${p.id}">
    <img src="${esc(p.img)}" alt="" loading="lazy"><span>${esc(p.name)}</span>
    <b>${esc(p.price)}</b><span class="btn">Order</span></a>`).join("")
    || `<p>Nothing matches. <a href="request.html">Request it instead</a>.</p>`;
}
$("#search").oninput = e => draw(e.target.value);
draw();
