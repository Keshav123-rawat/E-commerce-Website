let bagItems;
onLoad();
function onLoad() {
  let bagItemsStr = localStorage.getItem("bagItems");
  bagItems = bagItemsStr ? JSON.parse(bagItemsStr) : [];
  displayItemsOnHomePage();
  displayItemsOnHomePage2();
  displayItemsOnHomePage3();
}

function addToBag(itemId) {
  bagItems.push(itemId);
  console.log(bagItems);
  localStorage.setItem("bagItems", JSON.stringify(bagItems));
  displaybagIcon();
}

function displaybagIcon() {
  let bagItemCountElement = document.querySelector(".bag-item-count");
  if (bagItems.length > 0) {
    bagItemCountElement.style.visibility = "visible";
    bagItemCountElement.innerText = bagItems.length;
  } else {
    bagItemCountElement.style.visibility = "hidden";
  }
}

function displayItemsOnHomePage() {
  let itemsContainerElement = document.querySelector(".featured");
  if (!itemsContainerElement) {
    return;
  }
  let innerHTML = "";
  items.forEach((item) => {
    innerHTML += `<div class="product__item">
              <div class="product__banner">
                <a href="details.html" class="product__images">
                  <img src="${item.Image01}" alt="" class="product__img default">

                  <img src="${item.Image02}" alt="" class="product__img hover">
                </a>

                <div class="product__actions">
                  <a href="#" class="action__btn" aria-label="Quick View">
                    <i class="fi fi-rr-eye"></i>
                  </a>

                  <a href="#" class="action__btn" aria-label="Add To Wishlist">
                    <i class="fi fi-rr-heart"></i>
                  </a>

                  <a href="#" class="action__btn" aria-label="Compare">
                    <i class="fi fi-rr-shuffle"></i>
                  </a>
                </div>

                <div class="product__badge ${item.light_color}">${item.product__badge}</div>
              </div>


              <div class="product__content">
                <span class="product__category">${item.product__category}</span>
                <a href="details.html">
                  <h3 class="product__title">${item.product__title}</h3>
                </a>
                <div class="product__rating">
                  <i class="fi fi-rr-star"></i>
                  <i class="fi fi-rs-star"></i>
                  <i class="fi fi-rs-star"></i>
                  <i class="fi fi-rs-star"></i>
                  <i class="fi fi-rs-star"></i>
                  <i class="fi fi-rs-star"></i>
                </div>
                <div class="product__price flex">
                  <span class="new__price">${item.new__price}</span>
                  <span class="old__price">${item.old__price}</span>
                </div>

                <button onclick="addToBag(${item.Id})">
                <a href="#" class="action__btn cart__btn" aria-label="Add TO Cart">
                     <i class="fi fi-rs-shopping-bag-add"></i>
                     <i class="fi fi-rr-shopping-bag"></i>
                     </a>
                     </button>
              </div>
            </div>`;

    // ex
    // const imgBox = productCard.querySelector(".product__item");
    // imgBox.addEventListener("click", () => {
    //   sessionStorage.setItem("selectedProduct", JSON.stringify(product));
    //   window.location.href = "details.html";
    // });
    // ex end
  });

  itemsContainerElement.innerHTML = innerHTML;
}

function displayItemsOnHomePage2() {
  let itemsContainerElement = document.querySelector(".popular");
  if (!itemsContainerElement) {
    return;
  }
  let innerHTML = "";
  items2.forEach((item) => {
    innerHTML += `<div class="product__item">
              <div class="product__banner">
                <a href="details.html" class="product__images">
                  <img src="${item.Image01}" alt="" class="product__img default">

                  <img src="${item.Image02}" alt="" class="product__img hover">
                </a>

                <div class="product__actions">
                  <a href="#" class="action__btn" aria-label="Quick View">
                    <i class="fi fi-rr-eye"></i>
                  </a>

                  <a href="#" class="action__btn" aria-label="Add To Wishlist">
                    <i class="fi fi-rr-heart"></i>
                  </a>

                  <a href="#" class="action__btn" aria-label="Compare">
                    <i class="fi fi-rr-shuffle"></i>
                  </a>
                </div>

                <div class="product__badge ${item.light_color}">${item.product__badge}</div>
              </div>


              <div class="product__content">
                <span class="product__category">${item.product__category}</span>
                <a href="details.html">
                  <h3 class="product__title">${item.product__title}</h3>
                </a>
                <div class="product__rating">
                  <i class="fi fi-rr-star"></i>
                  <i class="fi fi-rs-star"></i>
                  <i class="fi fi-rs-star"></i>
                  <i class="fi fi-rs-star"></i>
                  <i class="fi fi-rs-star"></i>
                  <i class="fi fi-rs-star"></i>
                </div>
                <div class="product__price flex">
                  <span class="new__price">${item.new__price}</span>
                  <span class="old__price">${item.old__price}</span>
                </div>

               <button onclick="addToBag(${item.Id})">
                <a href="#" class="action__btn cart__btn" aria-label="Add TO Cart">
                     <i class="fi fi-rs-shopping-bag-add"></i>
                     <i class="fi fi-rr-shopping-bag"></i>
                     </a>
                     </button>
              </div>
            </div>`;
  });

  itemsContainerElement.innerHTML = innerHTML;
}

// new-added
function displayItemsOnHomePage3() {
  let itemsContainerElement = document.querySelector(".new-added");
  if (!itemsContainerElement) {
    return;
  }
  let innerHTML = "";
  items3.forEach((item) => {
    innerHTML += `<div class="product__item">
              <div class="product__banner">
                <a href="details.html" class="product__images">
                  <img src="${item.Image01}" alt="" class="product__img default">

                  <img src="${item.Image02}" alt="" class="product__img hover">
                </a>

                <div class="product__actions">
                  <a href="#" class="action__btn" aria-label="Quick View">
                    <i class="fi fi-rr-eye"></i>
                  </a>

                  <a href="#" class="action__btn" aria-label="Add To Wishlist">
                    <i class="fi fi-rr-heart"></i>
                  </a>

                  <a href="#" class="action__btn" aria-label="Compare">
                    <i class="fi fi-rr-shuffle"></i>
                  </a>
                </div>

                <div class="product__badge ${item.light_color}">${item.product__badge}</div>
              </div>


              <div class="product__content">
                <span class="product__category">${item.product__category}</span>
                <a href="details.html">
                  <h3 class="product__title">${item.product__title}</h3>
                </a>
                <div class="product__rating">
                  <i class="fi fi-rr-star"></i>
                  <i class="fi fi-rs-star"></i>
                  <i class="fi fi-rs-star"></i>
                  <i class="fi fi-rs-star"></i>
                  <i class="fi fi-rs-star"></i>
                  <i class="fi fi-rs-star"></i>
                </div>
                <div class="product__price flex">
                  <span class="new__price">${item.new__price}</span>
                  <span class="old__price">${item.old__price}</span>
                </div>

               <button onclick="addToBag(${item.Id})">
                <a href="#" class="action__btn cart__btn" aria-label="Add TO Cart">
                     <i class="fi fi-rs-shopping-bag-add"></i>
                     <i class="fi fi-rr-shopping-bag"></i>
                     </a>
                     </button>
              </div>
            </div>`;
  });

  itemsContainerElement.innerHTML = innerHTML;
}

// <!--=============== NEW ARRIVALS ===============-->
function newArrivals() {
  let newArrivalItems = document.querySelector(".newArrival");

  let innerHTML = "";
  items3.forEach((item) => {
    innerHTML += `
     <div class="product__item swiper-slide">
            <div class="product__banner">
              <a href="details.html" class="product__images">
                <img src="${item.Image01}" alt="" class="product__img default">

                <img src="${item.Image02}" alt="" class="product__img hover">
              </a>

              <div class="product__actions">
                <a href="#" class="action__btn" aria-label="Quick View">
                  <i class="fi fi-rr-eye"></i>
                </a>

                <a href="#" class="action__btn" aria-label="Add To Wishlist">
                  <i class="fi fi-rr-heart"></i>
                </a>

                <a href="#" class="action__btn" aria-label="Compare">
                  <i class="fi fi-rr-shuffle"></i>
                </a>
              </div>

              <div class="product__badge ${item.light_color}">${item.product__badge}</div>
            </div>


            <div class="product__content">
              <span class="product__category">${item.product__category}</span>
              <a href="details.html">
                <h3 class="product__title">${item.product__title}</h3>
              </a>
              <div class="product__rating">
                <i class="fi fi-rr-star"></i>
                <i class="fi fi-rs-star"></i>
                <i class="fi fi-rs-star"></i>
                <i class="fi fi-rs-star"></i>
                <i class="fi fi-rs-star"></i>
                <i class="fi fi-rs-star"></i>
              </div>
              <div class="product__price flex">
                <span class="new__price">${item.new__price}</span>
                <span class="old__price">${item.old__price}</span>
              </div>

               <button onclick="addToBag(${item.Id})">
                <a href="#" class="action__btn cart__btn" aria-label="Add TO Cart">
                     <i class="fi fi-rs-shopping-bag-add"></i>
                     <i class="fi fi-rr-shopping-bag"></i>
                     </a>
                     </button>
            </div>
          </div>
    `;
  });

  newArrivalItems.innerHTML = innerHTML;
}
