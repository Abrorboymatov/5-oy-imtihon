let API = "https://68b6bfc073b3ec66cec28ce1.mockapi.io/assaxi";
function addUIShop(data) {
  if (data.length === 0) {
    empty_shop.classList.remove("hidden");
    section_card.classList.add("hidden");
  } else {
    empty_shop.classList.add("hidden");
    section_card.classList.remove("hidden");
  }

  data.forEach((value) => {
    let div = document.createElement("div");
    div.classList.add(
      "flex",
      "p-[10px]",
      "py-[10px]",
      "gap-5",
      "border-b",
      "border-b-gray-400"
    );
    div.innerHTML = `
                      <div class="w-[124px]">
                        <img src=${value.img}
                            alt="">
                    </div>
                    <div class="flex-1 flex flex-col md:flex-row gap-5 items-center justify-between">
                        <h3>${value.title}</h3>
                        <div class="flex flex-col md:flex-row gap-5 items-center">
                            <div class="flex items-center">
                                <div class="flex items-center">
                                   <button type="button" id=${value.id}
                                      class="decrement w-[26px] h-[26px] rounded-full border border-[#006bff] shrink-0 items-center justify-center ">
                                            -
                                    </button>
                                    <input type="text" id="counter-input-5" data-input-counter
                                        class="w-10 shrink-0 border-0  text-center text-sm font-medium text-gray-900 focus:outline-none focus:ring-0 "
                                        placeholder="" value=${
                                          value.counter
                                        } required />
                                    <button type="button" id=${value.id}
                                    class="increment w-[26px] h-[26px] rounded-full border border-[#006bff] shrink-0 items-center justify-center ">
                                      +
                                      </button>
                                </div>
                            </div>
                            <h4 class="text-[16px] text-[#006BFF] font-semibold">${value.userPrice.toLocaleString()} UZS</h4>
                            <div class="flex gap-1 items-center">
                                <button><img src="../assets/heart_gray.svg" alt="" class="w-[16px]"></button>
                                <button 
                                id=${value.id}
                                class="delete-shop"><img src="" alt=""><i class="fas fa-trash-alt"></i></button>
                            </div>
                        </div>
                    </div>`;
    shop_card.append(div);
  });
  let btns = document.querySelectorAll(".delete-shop");
  btns.forEach((value) => {
    value.addEventListener("click", (e) => {
      shop = shop.filter((item) => item.id != e.currentTarget.id);
      console.log(shop);
      localStorage.setItem("shop", JSON.stringify(shop));
      shopRefresh();
      totalPrice(shop);
    });
  });
}

function shopRefresh() {
  shop_card.innerHTML = "";
  addUIShop(shop);
}

addUIShop(shop);

shop_card.addEventListener("click", (e) => {
  if (e.target.classList.contains("increment")) {
    const id = e.target.id;

    increment(id);
  }
  if (e.target.classList.contains("decrement")) {
    const id = e.target.id;

    decrement(id);
  }
});

function increment(id) {
  shop = shop.map((value) =>
    value.id === id
      ? {
          ...value,
          counter: (value.counter += 1),
          userPrice: value.price * value.counter,
        }
      : value
  );
  localStorage.setItem("shop", JSON.stringify(shop));
  shopRefresh();
  totalPrice(shop);
}

function decrement(id) {
  shop = shop.map((value) =>
    value.id === id && value.counter > 1
      ? {
          ...value,
          counter: (value.counter -= 1),
          userPrice: value.price * value.counter,
        }
      : value
  );
  localStorage.setItem("shop", JSON.stringify(shop));
  shopRefresh();
  totalPrice(shop);
}

function totalPrice(shop) {
  let total_sum = shop.reduce((acc, value) => acc + value.userPrice, 0);
  total_shop.innerHTML = total_sum.toLocaleString() + " so'm";
}
totalPrice(shop);


 getData().then((res) => console.log(res));

 function addUI(data) {

  data.forEach(element => {
    let div = document.createElement("div")

    div.innerHTML = `

    `
  })
  
 }