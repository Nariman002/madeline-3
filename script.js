function addCake() {
  const name = document.getElementById("cake-name").value;
  const price = document.getElementById("cake-price").value;
  const img = document.getElementById("cake-img").value;

  const container = document.getElementById("cake-list");
  container.innerHTML += `
    <div>
      <img src="${img}" width="200">
      <h4>${name}</h4>
      <p>${price} AZN</p>
    </div>
  `;
}

function addShowcase() {
  const name = document.getElementById("showcase-name").value;
  const price = document.getElementById("showcase-price").value;
  const img = document.getElementById("showcase-img").value;

  const container = document.getElementById("showcase-list");
  container.innerHTML += `
    <div>
      <img src="${img}" width="200">
      <h4>${name}</h4>
      <p>${price} AZN</p>
    </div>
  `;
}
