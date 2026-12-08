const checkoutItemsContainer = document.querySelector("#checkout-items");
const checkoutOrderTotal = document.querySelector("#checkout-order-total");
const checkoutStatus = document.querySelector("#checkout-status");
const confirmCheckoutButton = document.querySelector("#confirm-checkout");
const paymentOptions = document.querySelector("#payment-options");
const placeOrderButton = document.querySelector("#place-order");
const checkoutSuccess = document.querySelector("#checkout-success");
const deliveryEstimate = document.querySelector("#delivery-estimate");
const addressSelect = document.querySelector("#delivery-address-select");
const editAddressButton = document.querySelector("#edit-address-button");
const changeAddressForm = document.querySelector("#change-address-form");
const changedAddressInput = document.querySelector("#changed-address");
const addressMessage = document.querySelector("#address-message");
const cancelAddressChangeButton = document.querySelector("#cancel-address-change");
const ordersStorageKey = "natshop-orders";
const checkoutItemKey = "natshop-checkout-item";
const estimatedDelivery = getEstimatedDelivery();
let checkoutItems = [];
let checkoutSource = "product";

function formatPrice(amount) {
    return `₹${new Intl.NumberFormat("en-IN", {
        maximumFractionDigits: 2
    }).format(amount)}`;
}

function formatWeight(grams) {
    return grams >= 1000 && grams % 1000 === 0
        ? `${grams / 1000} kg`
        : `${grams} g`;
}

function getEstimatedDelivery() {
    const date = new Date();
    date.setDate(date.getDate() + 2);
    return [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0")
    ].join("-");
}

function formatDeliveryDate(dateString) {
    const parts = dateString.split("-").map(Number);
    return new Date(parts[0], parts[1] - 1, parts[2]).toLocaleDateString(undefined, {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}

function readCheckoutItems() {
    const savedItem = sessionStorage.getItem(checkoutItemKey);
    if (!savedItem) {
        throw new Error("No product was selected. Return to the shop and choose Buy Now.");
    }

    let selection;
    try {
        selection = JSON.parse(savedItem);
    } catch (error) {
        throw new Error("The selected product details could not be read.");
    }

    let items;
    if (Array.isArray(selection)) {
        items = selection;
        checkoutSource = "cart";
    } else if (selection && Array.isArray(selection.items)) {
        items = selection.items;
        checkoutSource = selection.source === "cart" ? "cart" : "product";
    } else {
        items = [selection];
    }

    if (items.length === 0) {
        throw new Error("Your cart is empty. Return to the shop and add a product.");
    }

    return items.map(function (item) {
        if (!item || typeof item.name !== "string" || typeof item.image !== "string" ||
            !Number.isFinite(item.price) || !Number.isInteger(item.unitWeightGrams) ||
            item.unitWeightGrams <= 0) {
            throw new Error("The selected product details are invalid. Return to the shop and try again.");
        }

        if (!Number.isSafeInteger(item.quantity) || item.quantity < 1) {
            item.quantity = 1;
        }
        item.quantityGrams = item.unitWeightGrams * item.quantity;
        if (!Number.isSafeInteger(item.quantityGrams)) {
            throw new Error("The selected product quantity is invalid. Return to the shop and try again.");
        }
        return item;
    });
}

function renderProduct(item) {
    const entry = document.createElement("div");
    entry.className = "checkout-product-entry";

    const details = document.createElement("div");
    details.className = "checkout-product-details";

    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.name;

    const productInfo = document.createElement("div");
    const name = document.createElement("h3");
    name.textContent = item.name;
    const weight = document.createElement("p");
    weight.textContent = `Weight per item: ${formatWeight(item.unitWeightGrams)}`;
    const quantityControls = document.createElement("div");
    quantityControls.className = "quantity-controls";
    quantityControls.setAttribute("aria-label", `Quantity for ${item.name}`);

    const decreaseButton = document.createElement("button");
    decreaseButton.type = "button";
    decreaseButton.className = "quantity-decrease";
    decreaseButton.textContent = "−";
    decreaseButton.setAttribute("aria-label", `Decrease ${item.name} quantity`);

    const quantity = document.createElement("span");
    quantity.className = "product-quantity";
    quantity.setAttribute("aria-live", "polite");

    const increaseButton = document.createElement("button");
    increaseButton.type = "button";
    increaseButton.className = "quantity-increase";
    increaseButton.textContent = "+";
    increaseButton.setAttribute("aria-label", `Increase ${item.name} quantity`);

    quantityControls.append(decreaseButton, quantity, increaseButton);
    const total = document.createElement("p");
    total.className = "product-total";

    productInfo.append(name, weight, quantityControls, total);
    details.append(image, productInfo);
    entry.appendChild(details);
    checkoutItemsContainer.appendChild(entry);
    decreaseButton.addEventListener("click", function () {
        updateQuantity(item, item.quantity - 1, entry);
    });
    increaseButton.addEventListener("click", function () {
        updateQuantity(item, item.quantity + 1, entry);
    });
    deliveryEstimate.textContent = `Estimated delivery: in 2 days — ${formatDeliveryDate(estimatedDelivery)}`;
    updateQuantity(item, item.quantity, entry);
}

function updateQuantity(item, quantity, entry) {
    if (!Number.isSafeInteger(quantity) || quantity < 1 ||
        !Number.isSafeInteger(item.unitWeightGrams * quantity)) {
        return;
    }

    item.quantity = quantity;
    item.quantityGrams = item.unitWeightGrams * quantity;
    try {
        sessionStorage.setItem(checkoutItemKey, JSON.stringify({
            source: checkoutSource,
            items: checkoutItems
        }));
        checkoutStatus.textContent = "";
    } catch (error) {
        checkoutStatus.textContent = "Quantity updated, but it may not be retained if you reload.";
    }
    entry.querySelector(".product-quantity").textContent = quantity;
    entry.querySelector(".quantity-decrease").disabled = quantity === 1;
    entry.querySelector(".product-total").textContent =
        `Subtotal: ${formatPrice(item.price * item.quantityGrams / 1000)}`;
    updateOrderTotal();
}

function updateOrderTotal() {
    const total = checkoutItems.reduce(function (sum, item) {
        return sum + item.price * item.quantityGrams / 1000;
    }, 0);
    checkoutOrderTotal.textContent = `Order total: ${formatPrice(total)}`;
}

try {
    checkoutItems = readCheckoutItems();
    checkoutItems.forEach(renderProduct);
} catch (error) {
    checkoutStatus.textContent = error.message;
    confirmCheckoutButton.disabled = true;
}

editAddressButton.addEventListener("click", function () {
    changedAddressInput.value = addressSelect.value;
    addressMessage.textContent = "";
    addressSelect.disabled = true;
    editAddressButton.hidden = true;
    changeAddressForm.hidden = false;
    changedAddressInput.focus();
});

cancelAddressChangeButton.addEventListener("click", function () {
    changeAddressForm.hidden = true;
    addressSelect.disabled = false;
    editAddressButton.hidden = false;
    addressMessage.textContent = "";
});

changeAddressForm.addEventListener("submit", function (event) {
    event.preventDefault();
    try {
        deliveryAddressStorage.changeSelectedAddress(changedAddressInput.value);
        changeAddressForm.hidden = true;
        addressSelect.disabled = false;
        editAddressButton.hidden = false;
        addressMessage.textContent = "";
    } catch (error) {
        addressMessage.textContent = error.message;
    }
});

confirmCheckoutButton.addEventListener("click", function () {
    if (checkoutItems.length === 0) {
        return;
    }
    paymentOptions.hidden = false;
    checkoutStatus.textContent = "";
    paymentOptions.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

placeOrderButton.addEventListener("click", function () {
    const selectedPayment = document.querySelector('input[name="payment-method"]:checked');
    if (!selectedPayment) {
        checkoutStatus.textContent = "Choose UPI or Net Banking to continue.";
        return;
    }

    let address;
    try {
        address = deliveryAddressStorage.getSelectedAddress();
    } catch (error) {
        checkoutStatus.textContent = "Unable to load your delivery address. Please reload and try again.";
        return;
    }

    const order = {
        id: `NS-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
        createdAt: new Date().toISOString(),
        status: "placed",
        address: address,
        paymentMethod: selectedPayment.value,
        estimatedDelivery: estimatedDelivery,
        total: checkoutItems.reduce(function (sum, item) {
            return sum + item.price * item.quantityGrams / 1000;
        }, 0),
        items: checkoutItems.map(function (item) {
            return Object.assign({}, item);
        })
    };

    try {
        const orders = JSON.parse(localStorage.getItem(ordersStorageKey) || "[]");
        if (!Array.isArray(orders)) {
            throw new TypeError("Saved orders must be a list.");
        }
        orders.unshift(order);
        localStorage.setItem(ordersStorageKey, JSON.stringify(orders));
    } catch (error) {
        checkoutStatus.textContent = "Unable to save your order. Please try again.";
        return;
    }

    try {
        sessionStorage.removeItem(checkoutItemKey);
    } catch (error) {
        checkoutStatus.textContent = "Order saved, but checkout could not be cleared from this session.";
    }

    if (checkoutSource === "cart") {
        try {
            cartStorage.clear();
        } catch (error) {
            checkoutStatus.textContent = "Order saved, but your cart could not be cleared.";
        }
    }

    checkoutSuccess.replaceChildren();
    const heading = document.createElement("h2");
    heading.textContent = "Order placed successfully!";
    const orderId = document.createElement("p");
    orderId.textContent = `Order ID: ${order.id}`;
    const payment = document.createElement("p");
    payment.textContent = `Payment method: ${order.paymentMethod}`;
    const deliveryAddress = document.createElement("p");
    deliveryAddress.textContent = `Delivery address: ${order.address}`;
    const total = document.createElement("p");
    total.textContent = `Total: ${formatPrice(order.total)}`;
    const orderedItems = document.createElement("ul");
    orderedItems.className = "checkout-order-items";
    order.items.forEach(function (item) {
        const listItem = document.createElement("li");
        listItem.textContent = `${item.name} — ${formatWeight(item.unitWeightGrams)} × ${item.quantity} — ${formatPrice(item.price * item.quantityGrams / 1000)}`;
        orderedItems.appendChild(listItem);
    });
    const delivery = document.createElement("p");
    delivery.textContent = `Estimated delivery: in 2 days — ${formatDeliveryDate(order.estimatedDelivery)}`;
    const ordersLink = document.createElement("a");
    ordersLink.href = "orders.html";
    ordersLink.textContent = "View My Orders";
    checkoutSuccess.append(heading, orderId, payment, orderedItems, deliveryAddress, total, delivery, ordersLink);
    checkoutSuccess.hidden = false;
    paymentOptions.hidden = true;
    confirmCheckoutButton.disabled = true;
    placeOrderButton.disabled = true;
});
