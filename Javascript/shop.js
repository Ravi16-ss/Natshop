const products = [
    {
        id: 1,
        name: "Potato",
        price: 40,
        category: "Vegetables",
        description: "Fresh farm potatoes",
        image: "../Image/Potato-New.jpeg"
    },
    {
        id: 2,
        name: "Tomato",
        price: 30,
        category: "Vegetables",
        description: "Juicy, ripe tomatoes",
        image: "../Image/Tomato_je.jpg"
    },
    {
        id: 3,
        name: "Onion",
        price: 35,
        category: "Vegetables",
        description: "Everyday cooking onions",
        image: "../Image/onion-499146870-612x612.jpg"
    },
    {
        id: 4,
        name: "Carrot",
        price: 45,
        category: "Vegetables",
        description: "Crunchy, sweet carrots",
        image: "../Image/fresh-vegetables-carrot.jpg"
    },
    {
        id: 5,
        name: "Cucumber",
        price: 30,
        category: "Vegetables",
        description: "Cool, crisp cucumbers",
        image: "../Image/cucumber.jpg"
    },
    {
        id: 6,
        name: "Cabbage",
        price: 35,
        category: "Vegetables",
        description: "Fresh green cabbage",
        image: "../Image/cabbage-673162168-612x612.jpg"
    },
    {
        id: 7,
        name: "Cauliflower",
        price: 40,
        category: "Vegetables",
        description: "Fresh cauliflower",
        image: "../Image/cauliflower.jpg"
    },
    {
        id: 8,
        name: "Broccoli",
        price: 70,
        category: "Vegetables",
        description: "Fresh green broccoli",
        image: "../Image/bunches-broccoli-wooden-box-near-whole-fresh-broccoli_176474-413.avif"
    },
    {
        id: 9,
        name: "Bell Pepper",
        price: 60,
        category: "Vegetables",
        description: "Colorful, crisp bell peppers",
        image: "../Image/Bell-peppers.webp"
    },
    {
        id: 10,
        name: "Eggplant",
        price: 45,
        category: "Vegetables",
        description: "Fresh purple eggplant",
        image: "../Image/two-eggplants-on-a-wooden-table.jpg"
    },
    {
        id: 11,
        name: "Garlic",
        price: 80,
        category: "Vegetables",
        description: "Flavorful garlic bulbs",
        image: "../Image/garlic.jpg"
    },
    {
        id: 12,
        name: "Ginger",
        price: 90,
        category: "Vegetables",
        description: "Fresh aromatic ginger",
        image: "../Image/ginger.webp"
    },
    {
        id: 13,
        name: "Okra",
        price: 50,
        category: "Vegetables",
        description: "Tender green okra",
        image: "../Image/okra.jpg"
    },
    {
        id: 14,
        name: "Green Peas",
        price: 55,
        category: "Vegetables",
        description: "Sweet green peas",
        image: "../Image/green-peas.jpg"
    },
    {
        id: 15,
        name: "Pumpkin",
        price: 40,
        category: "Vegetables",
        description: "Fresh, naturally sweet pumpkin",
        image: "../Image/pumpkin-cut-slice-white-background-piece-35615.jpg"
    },
    {
        id: 16,
        name: "Apple",
        price: 120,
        category: "Fruits",
        description: "Crisp, sweet apples",
        image: "../Image/apple-1389127939-612x612.jpg"
    },
    {
        id: 17,
        name: "Banana",
        price: 50,
        category: "Fruits",
        description: "Fresh, naturally sweet bananas",
        image: "../Image/banana.jpg"
    },
    {
        id: 18,
        name: "Orange",
        price: 80,
        category: "Fruits",
        description: "Juicy citrus oranges",
        image: "../Image/orange-185284489-612x612.jpg"
    },
    {
        id: 19,
        name: "Mango",
        price: 100,
        category: "Fruits",
        description: "Sweet seasonal mangoes",
        image: "../Image/mango.jpg"
    },
    {
        id: 20,
        name: "Grapes",
        price: 90,
        category: "Fruits",
        description: "Fresh, juicy grapes",
        image: "../Image/grapes-489520104-612x612.jpg"
    },
    {
        id: 21,
        name: "Pineapple",
        price: 70,
        category: "Fruits",
        description: "Sweet tropical pineapple",
        image: "../Image/pienapple@1-1-of-3-scaled.webp"
    },
    {
        id: 22,
        name: "Papaya",
        price: 55,
        category: "Fruits",
        description: "Ripe and refreshing papaya",
        image: "../Image/Papaye_Multipage_Plante_320x245-1.webp"
    },
    {
        id: 23,
        name: "Watermelon",
        price: 35,
        category: "Fruits",
        description: "Refreshing, juicy watermelon",
        image: "../Image/watermeloen_2.jpg"
    },
    {
        id: 24,
        name: "Strawberry",
        price: 180,
        category: "Fruits",
        description: "Sweet, ripe strawberries",
        image: "../Image/closeup-shot-fresh-ripe-strawberries-isolated-white-surface_181624-54939.avif"
    },
    {
        id: 25,
        name: "Guava",
        price: 65,
        category: "Fruits",
        description: "Fresh, fragrant guavas",
        image: "../Image/Guava-SpotlessFruits_1000x1000.webp"
    },
    {
        id: 26,
        name: "Pomegranate",
        price: 140,
        category: "Fruits",
        description: "Juicy pomegranates",
        image: "../Image/Pomegranate-Premium.jpeg"
    },
    {
        id: 27,
        name: "Spinach",
        price: 35,
        category: "Greens",
        description: "Tender, leafy greens",
        image: "../Image/spinach.jpg"
    },
    {
        id: 28,
        name: "Lettuce",
        price: 45,
        category: "Greens",
        description: "Fresh, crisp lettuce leaves",
        image: "../Image/images (1).jpg"
    },
    {
        id: 29,
        name: "Kale",
        price: 60,
        category: "Greens",
        description: "Fresh dark leafy kale",
        image: "../Image/DeWatermark.ai_1737391346909-removebg-preview.jpg"
    },
    {
        id: 30,
        name: "Coriander",
        price: 20,
        category: "Greens",
        description: "Fresh coriander leaves",
        image: "../Image/images (3).jpg"
    },
    {
        id: 31,
        name: "Mint",
        price: 20,
        category: "Greens",
        description: "Fresh, fragrant mint leaves",
        image: "../Image/MINT@1-3-of-3.webp"
    },
    {
        id: 32,
        name: "Fenugreek Leaves",
        price: 25,
        category: "Greens",
        description: "Fresh fenugreek leaves",
        image: "../Image/71KHkFkPO+L.jpg"
    },
    {
        id: 33,
        name: "Curry Leaves",
        price: 20,
        category: "Greens",
        description: "Aromatic curry leaves",
        image: "../Image/istockphoto-1503620851-612x612.jpg"
    },
    {
        id: 34,
        name: "Almonds",
        price: 250,
        category: "Nuts",
        description: "Crunchy whole almonds",
        image: "../Image/images (4).jpg"
    },
    {
        id: 35,
        name: "Cashews",
        price: 300,
        category: "Nuts",
        description: "Creamy whole cashews",
        image: "../Image/81q5BSbd+rS.jpg"
    },
    {
        id: 36,
        name: "Peanuts",
        price: 120,
        category: "Nuts",
        description: "Roasting-quality peanuts",
        image: "../Image/peanut-plant-with-green-leaves-and-root-system-in-soil-field-free-photo.jpg"
    },
    {
        id: 37,
        name: "Walnuts",
        price: 350,
        category: "Nuts",
        description: "Crunchy walnut kernels",
        image: "../Image/walnut-bowl-down-1_1.jpg"
    },
    {
        id: 38,
        name: "Pistachios",
        price: 400,
        category: "Nuts",
        description: "Tasty whole pistachios",
        image: "../Image/pistachios-with-shell-roasted-and-salted-250g-premium-pista-dry-fruits-crunchy-and-fresh-dry-fruits-and-nuts-a4909-550x550.jpg"
    },
    {
        id: 39,
        name: "Hazelnuts",
        price: 380,
        category: "Nuts",
        description: "Fresh, crunchy hazelnuts",
        image: "../Image/HnIwJpjH.jpeg"
    },
    {
        id: 40,
        name: "Wheat",
        price: 60,
        category: "Grains",
        description: "Quality whole wheat grains",
        image: "../Image/golden-wheat-closeup-stockcake.jpg"
    },
    {
        id: 41,
        name: "Rice",
        price: 70,
        category: "Grains",
        description: "Everyday quality rice",
        image: "../Image/rice-8057412_1280.jpg"
    },
    {
        id: 42,
        name: "Brown Rice",
        price: 90,
        category: "Grains",
        description: "Nutty whole-grain brown rice",
        image: "../Image/istockphoto-1409236261-612x612.jpg"
    },
    {
        id: 43,
        name: "Oats",
        price: 100,
        category: "Grains",
        description: "Wholesome rolled oats",
        image: "../Image/images (2).jpg"
    },
    {
        id: 44,
        name: "Corn",
        price: 45,
        category: "Grains",
        description: "Sweet whole corn",
        image: "../Image/1687987003387.webp"
    },
    {
        id: 45,
        name: "Barley",
        price: 80,
        category: "Grains",
        description: "Nutritious whole barley",
        image: "../Image/7793f565-f14a-4192-8fa0-fbfc24df9d67_V7MTDKW3O1_MN_20112025.avif"
    },
    {
        id: 46,
        name: "Millet",
        price: 75,
        category: "Grains",
        description: "Wholesome millet grains",
        image: "../Image/Millets-Grain-that-heals-the-land-1024x576.jpg"
    },
    {
        id: 47,
        name: "Quinoa",
        price: 180,
        category: "Grains",
        description: "Quality whole quinoa",
        image: "../Image/Untitled-design-12_11zon-768x768.webp"
    },
    {
        id: 48,
        name: "Ragi",
        price: 65,
        category: "Grains",
        description: "Nutritious finger millet",
        image: "../Image/65-2.webp"
    }
];

let activeCategory = "All";

const productGrid = document.querySelector(".grid-container");
const searchInput = document.querySelector("#search");
const categoryButtons = document.querySelectorAll(".btn button");
const cartCount = document.querySelector("#cart-count");
const quantityOptions = [
    { grams: 250, label: "250 g" },
    { grams: 500, label: "500 g" },
    { grams: 1000, label: "1 kg" },
    { grams: 2000, label: "2 kg" }
];

function formatPrice(amount) {
    return `₹${new Intl.NumberFormat("en-IN", {
        maximumFractionDigits: 2
    }).format(amount)}`;
}

function updateProductPrice(product, quantitySelect, price) {
    const quantityGrams = Number(quantitySelect.value);
    const selectedWeight = quantityOptions.find(function (optionDetails) {
        return optionDetails.grams === quantityGrams;
    });

    price.textContent = `${formatPrice(product.price * quantityGrams / 1000)} for ${selectedWeight.label} (${formatPrice(product.price)} / kg)`;
}

function renderProducts() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const filteredProducts = products.filter(function (product) {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm);
        const matchesCategory = activeCategory === "All" || product.category === activeCategory;
        return matchesSearch && matchesCategory;
    });

    productGrid.replaceChildren();

    if (filteredProducts.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "empty-message";
        emptyMessage.textContent = "No products found.";
        productGrid.appendChild(emptyMessage);
        return;
    }

    filteredProducts.forEach(function (product) {
        const card = document.createElement("article");
        card.className = "product-card";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;

        const name = document.createElement("h3");
        name.textContent = product.name;

        const description = document.createElement("p");
        description.className = "product-description";
        description.textContent = product.description;

        const category = document.createElement("p");
        category.className = "product-category";
        category.textContent = product.category;

        const price = document.createElement("p");
        price.className = "product-price";

        const quantityLabel = document.createElement("label");
        quantityLabel.className = "quantity-label";
        quantityLabel.htmlFor = `quantity-${product.id}`;
        quantityLabel.textContent = "Weight";

        const quantitySelect = document.createElement("select");
        quantitySelect.className = "product-quantity";
        quantitySelect.id = `quantity-${product.id}`;
        quantityOptions.forEach(function (optionDetails) {
            const option = document.createElement("option");
            option.value = optionDetails.grams;
            option.textContent = optionDetails.label;
            if (optionDetails.grams === 1000) {
                option.selected = true;
            }
            quantitySelect.appendChild(option);
        });
        quantitySelect.addEventListener("change", function () {
            updateProductPrice(product, quantitySelect, price);
        });
        updateProductPrice(product, quantitySelect, price);

        const addButton = document.createElement("button");
        addButton.type = "button";
        addButton.className = "add-to-cart";
        addButton.dataset.productId = product.id;
        addButton.textContent = "Add to Cart";

        card.append(image, name, description, category, price, quantityLabel, quantitySelect, addButton);
        productGrid.appendChild(card);
    });
}

function updateCartCount() {
    cartCount.textContent = cartStorage.getItems().reduce(function (count, item) {
        return count + item.quantity;
    }, 0);
}

searchInput.addEventListener("input", renderProducts);

categoryButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        activeCategory = button.dataset.category;
        categoryButtons.forEach(function (categoryButton) {
            categoryButton.classList.toggle("active", categoryButton === button);
        });
        renderProducts();
    });
});

productGrid.addEventListener("click", function (event) {
    const addButton = event.target.closest(".add-to-cart");
    if (!addButton) {
        return;
    }

    const productId = Number(addButton.dataset.productId);
    const product = products.find(function (item) {
        return item.id === productId;
    });
    const quantityGrams = Number(addButton.parentElement.querySelector(".product-quantity").value);
    cartStorage.addProduct(product, quantityGrams);
    updateCartCount();
    addButton.textContent = "Added!";
    window.setTimeout(function () {
        addButton.textContent = "Add to Cart";
    }, 1000);
});

window.addEventListener("cartchange", updateCartCount);
window.addEventListener("storage", updateCartCount);

renderProducts();
updateCartCount();
