$("#methods").innerHTML = BAHIR.payments.map(m => `<div class="summary"><h2>${esc(m)}</h2><span>${payDetails(m)}</span></div>`).join("");
