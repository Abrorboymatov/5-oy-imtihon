

let API = "https://68b6bfc073b3ec66cec28ce1.mockapi.io/assaxi";

fetch(API)
  .then(res => res.json())
  .then(data => {
    let container = document.getElementById("products");
    container.innerHTML = "";

    data.forEach(item => {
      let card = document.createElement("div");
      card.innerHTML = `
        <div class="w-full relative bg-white p-3 rounded-xl shadow-md h-[350px] md:h-[420px] flex flex-col justify-between">
          
          <div>
            <img src="${item.img}" alt="${item.title}" class="w-[200px] mx-auto" />
          </div>
          
          <div class="absolute top-1 right-1">
            <i class="fa-regular fa-heart cursor-pointer"></i>
          </div>
          
          <div>
            <h4 class="text-[#141821] font-semibold text-[14px] max-w-[215px] mt-2 line-clamp-2">
              ${item.title}
            </h4>
            <div class="flex justify-between mt-3 items-center">
              <div><img src="./assets/5star.png" alt="5stars" /></div>
              <p class="text-[#C2C6D1] text-[12px]">3 отзывов</p>
            </div>
            <h3 class="text-[#006BFF] text-[18px] font-bold my-4">
              ${item.price} сум
            </h3>
          </div>
          
          <div class="flex justify-between items-center mt-auto">
            <button
              class="bg-[#006BFF] text-white text-[13px] font-bold w-[172px] h-[40px] rounded-lg"
            >
              Купить в один клик
            </button>
            <button
              class="bg-[#00BFAF] mb-4 rounded-lg flex items-center justify-center w-[50px] h-[40px]"
            >
              <img src="./assets/savatga.png" alt="savatga" />
            </button>
          </div>

        </div>
      `;
      container.appendChild(card);
    });
  })
  .catch(err => console.error("Xatolik:", err));





      const menuBtn = document.getElementById("menu-btn");
      const closeBtn = document.getElementById("close-btn");
      const mobileMenu = document.getElementById("mobile-menu");

      // Burger tugmasini bosganda menyu ochiladi
      menuBtn.addEventListener("click", () => {
        mobileMenu.classList.remove("hidden");
      });

      // X tugmasini bosganda menyu yopiladi
      closeBtn.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
      });
