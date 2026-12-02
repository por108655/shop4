// โหลดข้อมูลตะกร้าสินค้าจาก LocalStorage
let cart = JSON.parse(localStorage.getItem("fruitCart")) || [];

// เลือก Element
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const totalItems = document.getElementById("total-items");
const clearButton = document.getElementById("clear-cart");

const openCart = document.getElementById("open-cart");
const closeCart = document.getElementById("close-cart");
const cartOverlay = document.getElementById("cart-overlay");

// ================= เปิดตะกร้าสินค้า =================

openCart.addEventListener("click", function () {
    cartOverlay.classList.add("active");
});

// ================= ปิดตะกร้าสินค้า =================

closeCart.addEventListener("click", function () {
    cartOverlay.classList.remove("active");
});

// คลิกพื้นที่ด้านนอกเพื่อปิดตะกร้า
cartOverlay.addEventListener("click", function (event) {
    if (event.target === cartOverlay) {
        cartOverlay.classList.remove("active");
    }
});

// กด ESC เพื่อปิดตะกร้า
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        cartOverlay.classList.remove("active");
    }
});

// ================= เพิ่มสินค้าลงตะกร้า =================

document.querySelectorAll(".add-to-cart").forEach(button => {

    button.addEventListener("click", function () {

        const card = this.closest(".product-card");

        const name = card.querySelector("h2").textContent.trim();
        const image = card.querySelector("img").src;
        const quantityInput = card.querySelector(".quantity");
        const quantity = Number(quantityInput.value);

        // ตรวจสอบจำนวนสินค้า
        if (!Number.isInteger(quantity) || quantity < 1) {
            alert("กรุณาเลือกจำนวนสินค้าให้ถูกต้อง");
            quantityInput.value = 1;
            return;
        }

        // ตรวจสอบว่าสินค้ามีอยู่แล้วหรือไม่
        const existing = cart.find(item => item.name === name);

        if (existing) {
            existing.quantity += quantity;
        } else {
            cart.push({
                name: name,
                image: image,
                quantity: quantity
            });
        }

        // บันทึกข้อมูล
        saveCart();

        alert("เพิ่ม " + name + " ลงในตะกร้าเรียบร้อยแล้ว!");

        // คืนค่าจำนวนเป็น 1
        quantityInput.value = 1;

    });

});

// ================= บันทึกข้อมูลตะกร้า =================

function saveCart() {

    localStorage.setItem("fruitCart", JSON.stringify(cart));

    renderCart();

}

// ================= แสดงสินค้าในตะกร้า =================

function renderCart() {

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        total += item.quantity;

        const div = document.createElement("div");
        div.className = "cart-item";

        // รูปสินค้า
        const img = document.createElement("img");
        img.src = item.image;
        img.alt = item.name;

        // รายละเอียดสินค้า
        const info = document.createElement("div");
        info.className = "cart-info";

        const name = document.createElement("h3");
        name.textContent = item.name;

        const qty = document.createElement("p");
        qty.textContent = "จำนวน " + item.quantity + " ชิ้น";

        // ปุ่มควบคุมจำนวน
        const controls = document.createElement("div");
        controls.className = "cart-controls";

        // ปุ่มลดจำนวน
        const minus = document.createElement("button");
        minus.type = "button";
        minus.textContent = "-";
        minus.onclick = function () {
            changeQuantity(index, -1);
        };

        // ปุ่มเพิ่มจำนวน
        const plus = document.createElement("button");
        plus.type = "button";
        plus.textContent = "+";
        plus.onclick = function () {
            changeQuantity(index, 1);
        };

        // ปุ่มลบสินค้า
        const remove = document.createElement("button");
        remove.type = "button";
        remove.textContent = "ลบ";
        remove.className = "remove-item";
        remove.onclick = function () {
            removeItem(index);
        };

        // เพิ่มปุ่มลงในส่วนควบคุม
        controls.append(minus, plus, remove);

        // รวมรายละเอียดสินค้า
        info.append(name, qty, controls);

        div.append(img, info);

        cartItems.appendChild(div);

    });

    // ถ้าไม่มีสินค้าในตะกร้า
    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-cart">ยังไม่มีสินค้าในตะกร้า</p>';

    }

    // อัปเดตจำนวนสินค้าทั้งหมด
    cartCount.textContent = total;
    totalItems.textContent = total;

}

// ================= เพิ่มหรือลดจำนวนสินค้า =================

function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    // ถ้าจำนวนเหลือ 0 ให้ลบสินค้าออก
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();

}

// ================= ลบสินค้าออกจากตะกร้า =================

function removeItem(index) {

    cart.splice(index, 1);

    saveCart();

}

// ================= ล้างสินค้าทั้งหมด =================

clearButton.addEventListener("click", function () {

    if (cart.length === 0) {
        alert("ไม่มีสินค้าในตะกร้า");
        return;
    }

    if (confirm("ต้องการล้างสินค้าทั้งหมดในตะกร้าหรือไม่?")) {

        cart = [];

        saveCart();

    }

});

// ================= เริ่มต้นแสดงตะกร้า =================

renderCart();