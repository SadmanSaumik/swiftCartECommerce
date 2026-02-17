const loadCategories = () => {
  const url = "https://fakestoreapi.com/products/categories";
  fetch(url)
    .then((res) => res.json())
    .then((data) => displayCategories(data));
};

const loadAllProducts = () => {
  const url = "https://fakestoreapi.com/products";
  fetch(url)
    .then((res) => res.json())
    .then((data) => displayProducts(data));
};

const displayCategories = (categories) => {
  const categoryContainer = document.getElementById("category-container");
  categoryContainer.innerHTML = "";

  const btnAll = document.createElement("button");
  btnAll.classList = "btn btn-primary rounded-full capitalize";
  btnAll.innerText = "All";

  btnAll.addEventListener("click", () => {
    loadAllProducts();
  });

  categoryContainer.append(btnAll);

  categories.forEach((category) => {
    const btnCategory = document.createElement("button");
    btnCategory.classList =
      "btn btn-outline btn-primary rounded-full capitalize";
    btnCategory.id = category;
    btnCategory.innerText = category;
    // document
    //   .getElementById(`${category}`)
    //   .addEventListener("click", () => loadCategoryProducts(category));
    btnCategory.addEventListener("click", () => {
      loadCategoryProducts(category);
    });
    categoryContainer.append(btnCategory);
  });
};

loadCategories();
loadAllProducts();

const loadCategoryProducts = (category) => {
  const url = `https://fakestoreapi.com/products/category/${category}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => displayProducts(data));
};

const displayProducts = (products) => {
  const productContainer = document.getElementById("product-container");
  productContainer.innerHTML = "";
  products.forEach((product) => {
    const productDiv = document.createElement("div");
    productDiv.innerHTML = `
      <div class="product-card">
            <div class="product-image">
              <img
                src="${product.image}"
              />
            </div>
            <div class="p-6">
              <div class="flex items-center justify-between mb-3">
                <span class="category-badge capitalize">${product.category}</span>
                <div class="flex items-center gap-1">
                  <i class="fas fa-star rating"></i>
                  <span class="text-sm font-semibold text-gray-700">${product.rating.rate}</span>
                  <span class="text-sm text-gray-500">(${product.rating.count})</span>
                </div>
              </div>
              <h3 class="text-lg font-bold truncate text-gray-900 mb-2">
                ${product.title}
              </h3>
              <p class="text-2xl font-bold text-gray-900 mb-4">$109.95</p>
              <div class="flex gap-3">
                <button onclick="loadProductDetails(${product.id})"
                  class="btn btn-outline flex-1 flex items-center justify-center gap-2"
                >
                  <i class="far fa-eye"></i>
                  Details
                </button>
                <button
                  class="btn btn-primary flex-1 flex items-center justify-center gap-2"
                >
                  <i class="fas fa-shopping-cart"></i>
                  Add
                </button>
              </div>
            </div>
          </div>
    `;
    productContainer.appendChild(productDiv);
  });
};

const loadProductDetails = (id) => {
  const url = `https://fakestoreapi.com/products/${id}`;

  fetch(url)
    .then((res) => res.json())
    .then((data) => displayProductDetails(data));
};

const displayProductDetails = (product) => {
  const detailsContainer = document.getElementById("details-container");

  detailsContainer.innerHTML = `
  
    <div class="flex flex-col items-center gap-4">

      <img src="${product.image}" class="h-48 object-contain">

      <h2 class="text-xl font-bold text-center">
        ${product.title}
      </h2>

      <p class="text-gray-600 text-center">
        ${product.description}
      </p>

      <div class="flex items-center gap-4">

        <span class="text-2xl font-bold text-primary">
          $${product.price}
        </span>

        <div class="flex items-center gap-1">
          ⭐ ${product.rating.rate}
          <span class="text-gray-500">
            (${product.rating.count})
          </span>
        </div>

      </div>

      <button class="btn btn-primary w-full">
        Add to Cart
      </button>

    </div>
  `;
  document.getElementById("my_modal_5").showModal();
};

// {
//     "id": 9,
//     "title": "WD 2TB Elements Portable External Hard Drive - USB 3.0 ",
//     "price": 64,
//     "description": "USB 3.0 and USB 2.0 Compatibility Fast data transfers Improve PC Performance High Capacity; Compatibility Formatted NTFS for Windows 10, Windows 8.1, Windows 7; Reformatting may be required for other operating systems; Compatibility may vary depending on user’s hardware configuration and operating system",
//     "category": "electronics",
//     "image": "https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_t.png",
//     "rating": {
//         "rate": 3.3,
//         "count": 203
//     }
// }
