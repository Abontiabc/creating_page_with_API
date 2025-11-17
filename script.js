fetch("products.json")
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById("bagContainer");

data.bags.forEach(bag => {
  container.innerHTML += `
  <div class="card bg-base-100 shadow-xl h-[400px] flex flex-col">
    <figure class="h-48 overflow-hidden">
      <img src="${bag.image}" class="w-full h-full object-contain" alt="${bag.name}" />
    </figure>

    <div class="card-body p-4 flex flex-col flex-grow text-gray-100">
      <h2 class="card-title text-lg font-semibold truncate text-white">${bag.name}</h2>
      <p class="text-sm truncate">Type: ${bag.type}</p>
      <p class="text-sm truncate">Material: ${bag.material}</p>
      <p class="font-bold mt-2 text-white">Price: $${bag.price}</p>
      <p class="text-sm">Rating: ⭐ ${bag.rating}</p>

      <div class="card-actions justify-end mt-auto">
        <button class="btn btn-sm btn-primary">Buy Now</button>
      </div>
    </div>
  </div>
  `;
});

  })
  .catch(err => console.error("Error loading bags:", err));
