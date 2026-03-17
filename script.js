const categoriesContainer = document.getElementById("categoriesContainer");
const treesContainer = document.getElementById("treesContainer");
const loadingSpinner = document.getElementById("loadingSpinner");
const allTreesBtn = document.getElementById("all-trees-btn");
const treeDetailsModal = document.getElementById("tree-details-modal");
const modelImage = document.getElementById("modelImage");
const modalCategory = document.getElementById("modalCategory");
const modalDescription = document.getElementById("modalDescription");
const modalPrice = document.getElementById("modalPrice");
const modelTitle = document.getElementById("modelTitle");
const cartContainer = document.getElementById("cartContainer");
const totalPrice = document.getElementById("totalPrice");
const emptyCartMessage = document.getElementById("emptyCartMessage");

let cart = [];

const showLoading = () => {
  loadingSpinner.classList.remove("hidden");
  treesContainer.innerHTML = "";
};
const hideLoading = () => {
  loadingSpinner.classList.add("hidden");
};

// categories func
const loadCategories = async () => {
  const res = await fetch(
    "https://openapi.programming-hero.com/api/categories",
  );
  const data = await res.json();
  data.categories.forEach((category) => {
    const btn = document.createElement("button");
    btn.className = "btn btn-outline w-full";
    btn.textContent = category.category_name;
    btn.onclick = () => selectedCategory(category.id, btn);
    categoriesContainer.append(btn);
  });
};

const selectedCategory = async (categoryId, btn) => {
  showLoading();

  const allButtons = document.querySelectorAll(
    "#categoriesContainer button, #all-trees-btn",
  );
  allButtons.forEach((btn) => {
    btn.classList.remove("btn-primary");
    btn.classList.add("btn-outline");
  });
  btn.classList.add("btn-primary");
  btn.classList.remove("btn-outline");

  const res = await fetch(
    `https://openapi.programming-hero.com/api/category/${categoryId}`,
  );
  const data = await res.json();
  console.log(data);
  displayTrees(data.plants);
  hideLoading();
};
// categories func

allTreesBtn.addEventListener("click", () => {
  const allButtons = document.querySelectorAll(
    "#categoriesContainer button, #all-trees-btn",
  );
  allButtons.forEach((btn) => {
    btn.classList.remove("btn-primary");
    btn.classList.add("btn-outline");
  });
  allTreesBtn.classList.add("btn-primary");
  allTreesBtn.classList.remove("btn-outline");

  loadTrees();
});

// trees func
const loadTrees = async () => {
  showLoading();
  const res = await fetch("https://openapi.programming-hero.com/api/plants");
  const data = await res.json();
  hideLoading();
  displayTrees(data.plants);
};

const displayTrees = (trees) => {
  trees.forEach((tree) => {
    const div = document.createElement("div");
    div.className = " card bg-white shadow-sm";
    div.innerHTML = `
          <figure>
                <img 
                onclick="openTreeModel(${tree.id})"
                class="h-48 w-full object-cover cursor-pointer"
                  src="${tree.image}"
                />
              </figure>
              <div class="card-body">
                <h2 onclick="openTreeModel(${tree.id})" class="card-title cursor-pointer hover:text-green-700">${tree.name}</h2>
                <p class="line-clamp-2">
                  ${tree.description}
                </p>
                <div class="badge badge-success badge-outline">Success</div>
                <div class=" flex justify-between items-center">
                    <h2 class="font-bold text-xl text-success">${tree.price}</h2>
                  <button onclick="addToCart(${tree.id}, '${tree.name}', ${tree.price})" class="btn btn-primary">cart</button>
                </div>
              </div>
        `;
    treesContainer.appendChild(div);
  });
};
// trees func

const openTreeModel = async (treeId) => {
  const res = await fetch(
    `https://openapi.programming-hero.com/api/plant/${treeId}`,
  );
  const data = await res.json();
  const plantDetails = data.plants;
  treeDetailsModal.showModal();
  modelTitle.textContent = plantDetails.name;
  modelImage.src = plantDetails.image;
  modalCategory.textContent = plantDetails.category;
  modalDescription.textContent = plantDetails.description;
  modalPrice.textContent = plantDetails.price;
};
// cart func
const addToCart = (id, name, price) => {
  const existingItem = cart.find((item) => item.id === id);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ id, name, price, quantity: 1 });
  }

  updateCart();
};

const updateCart = () => {
  cartContainer.innerHTML = "";

  if(cart.length === 0){
    emptyCartMessage.classList.remove('hidden')
    totalPrice.textContent = 0;
    return
  }
emptyCartMessage.classList.add('hidden')
  let total = 0;
  cart.forEach((item) => {
    total += item.price * item.quantity
    const div = document.createElement("div");
    div.className = "card card-body shadow-xl mb-8";
    div.innerHTML = `
      <div class="flex justify-between items-center">
                  <div>
                    <h2>${item.name}</h2>
                    <p>${item.price} x ${item.quantity}</p>
                  </div>
                  <button class="btn" onclick="removeFromCart(${item.id})">X</button>
                </div>
                <p class="text-right font-semibold text-xl text-green-700">
                  ${item.price * item.quantity}
                </p>
    `;
    cartContainer.appendChild(div);
  });
  totalPrice.innerText = total
};

const removeFromCart = (treeId) => {
  const updatedCartElements = cart.filter((item) => item.id != treeId);
  cart = updatedCartElements;
  updateCart()
};

loadCategories();
loadTrees();
