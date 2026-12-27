$("#req").onsubmit = e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  if (!/^https?:\/\//i.test(d.url)) return alert("Use a link that starts with http:// or https://");
  if (save("bahir_request", d)) location.href = "checkout.html?request=1";
  else alert("Your browser is blocking storage. Turn it on to continue.");
};
