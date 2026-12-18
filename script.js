// البحث عن المنتجات وتصفيتها
const search = document.getElementById("search");
const category = document.getElementById("category");
function filterProducts() {
    const keyword = search.value.trim().toLowerCase();
    let count = 0;
    document.querySelectorAll("#catalog .product").forEach(card => {
        const match = card.dataset.name.toLowerCase().includes(keyword) &&
            (category.value === "all" || card.dataset.category === category.value);
        card.hidden = !match;
        if (match) count++;
    });
    document.getElementById("empty").hidden = count !== 0;
}
if (search && category) {
    search.addEventListener("input", filterProducts);
    category.addEventListener("change", filterProducts);
}
// حساب قسيمة الشراء التجريبية
const products = {
    ps5: ["PlayStation 5 Slim", 750000, "ps5.webp"],
    ps4: ["PlayStation 4 Slim", 280000, "ps4.webp"],
    pro: ["PlayStation 5 Pro", 1100000, "pro.webp"],
    controller: ["DualSense Controller", 90000, "controller.webp"]
};
const form = document.getElementById("orderForm");
if (form) {
    const product = document.getElementById("product");
    const quantity = document.getElementById("quantity");
    const receipt = document.getElementById("receipt");
    const selected = new URLSearchParams(location.search).get("product");
    if (Object.hasOwn(products, selected)) product.value = selected;
    const money = value => value.toLocaleString("en-US") + " د.ع";
    function updateTotal() {
        const item = products[product.value];
        const qty = quantity.validity.valid ? Number(quantity.value) : 0;
        document.getElementById("preview").src = "images/" + item[2];
        document.getElementById("preview").alt = item[0];
        document.getElementById("unitPrice").textContent = money(item[1]);
        document.getElementById("total").textContent = money(item[1] * qty);
        receipt.hidden = true;
    }
    form.addEventListener("input", updateTotal);
    form.addEventListener("change", updateTotal);
    form.addEventListener("submit", event => {
        event.preventDefault();
        const item = products[product.value];
        receipt.textContent = "✓ قسيمة تدريبية — ليست فاتورة حقيقية\n" +
            item[0] + "\nالكمية: " + quantity.value + "\n" +
            "المجموع: " + money(item[1] * Number(quantity.value)) +
            "\nلم يتم إرسال الطلب أو تحصيل أي مبلغ.";
        receipt.hidden = false;
    });
    updateTotal();
}
