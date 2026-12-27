const $ = s => document.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
const page = document.body.dataset.page;
const link = (href, text, id) => `<a href="${href}" ${page === id ? 'aria-current="page"' : ""}>${text}</a>`;

document.body.insertAdjacentHTML("afterbegin", `<header>
  <a href="index.html"><img src="images/logo/Bahir.jpg" alt="Bahir home" width="66" height="60"></a>
  <nav>${link("request.html", "Request item", "request")}
  ${link("orders.html", "My orders", "orders")}${link("payment.html", "Payment info", "payment")}
  ${link("account.html", "My details", "account")}</nav></header>`);
document.body.insertAdjacentHTML("beforeend", `<footer>
  <p>Bahir brings items from overseas stores to Ethiopia.</p>
  <p>${link("request.html", "Request an item")} ${link("orders.html", "Check your orders")} ${link("payment.html", "How to pay")}</p>
  <p>&copy; 2026 Bahir</p></footer>`);

function payDetails(method) {
  const v = x => x ? esc(x) : "<em>not added yet</em>";
  if (method === "telebirr") return `Send with telebirr to <b>${v(BAHIR.telebirr)}</b>. Account name: ${v(BAHIR.accountName)}.`;
  if (method.includes("CBE")) return `Transfer with CBE Mobile Banking to account <b>${v(BAHIR.cbeAccount)}</b>. Account name: ${v(BAHIR.accountName)}.`;
  return "Pay in cash when you receive your item.";
}
