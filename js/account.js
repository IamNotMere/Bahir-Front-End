const f = $("#me");
for (const [k, v] of Object.entries(load("bahir_me", {}))) if (f.elements[k]) f.elements[k].value = v;
f.onsubmit = e => {
  e.preventDefault();
  $("#msg").textContent = save("bahir_me", Object.fromEntries(new FormData(f))) ? "Details saved" : "Could not save. Turn on browser storage.";
};
