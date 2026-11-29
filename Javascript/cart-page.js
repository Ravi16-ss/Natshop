const cartItems = document.querySelector("#cart-items");
const cartCount = document.querySelector("#cart-count");
const cartTotal = document.querySelector("#cart-total");
const emptyCartMessage = document.querySelector("#empty-cart-message");
const orderMessage = document.querySelector("#order-message");
const buyButton = document.querySelector("#buy-now");
const orderConfirmation = document.querySelector("#order-confirmation");
const trackOrderForm = document.querySelector("#track-order-form");
const trackOrderId = document.querySelector("#track-order-id");
const trackingResult = document.querySelector("#tracking-result");
const ordersStorageKey = "natshop-orders";
const orderStatuses = [
    { id: "placed", label: "Order Placed" },
    { id: "shipped", label: "Shipped" },
    { id: "out-for-delivery", label: "Out for Delivery" },
    { id: "delivered", label: "Delivered" }
];

const weightOptions = [
    { grams: 250, label: "250 g" },
    { grams: 500, label: "500 g" },
    { grams: 1000, label: "1 kg" },
    { grams: 2000, label: "2 kg" },
    { grams: 5000, label: "5 kg" }
];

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

function getOrders() {
    try {
        const orders = JSON.parse(localStorage.getItem(ordersStorageKey) || "[]");
        return Array.isArray(orders) ? orders : [];
    } catch (error) {
        throw new Error("Saved order data could not be read.");
    }
}

function renderOrder(order) {
    trackingResult.replaceChildren();

    const currentStatusIndex = orderStatuses.findIndex(function (status) {
        return status.id === order.status;
    });
    const activeStatusIndex = currentStatusIndex < 0 ? 0 : currentStatusIndex;
    const card = document.createElement("article");
    card.className = "tracking-card";

    const heading = document.createElement("h3");
    heading.textContent = `Order ${order.id}`;

    const status = document.createElement("p");
    status.className = "tracking-status";
    status.textContent = `Status: ${orderStatuses[activeStatusIndex].label}`;

    const steps = document.createElement("ol");
    steps.className = "tracking-steps";
    steps.setAttribute("aria-label", "Order progress");
    orderStatuses.forEach(function (orderStatus, index) {
        const step = document.createElement("li");
        step.className = "tracking-step";
        if (index < activeStatusIndex) {
            step.classList.add("is-complete");
        } else if (index === activeStatusIndex) {
            step.classList.add("is-current");
            step.setAttribute("aria-current", "step");
        } else {
            step.classList.add("is-upcoming");
        }

        const marker = document.createElement("span");
        marker.className = "tracking-step-marker";
        marker.setAttribute("aria-hidden", "true");

        const label = document.createElement("span");
        label.className = "tracking-step-label";
        label.textContent = orderStatus.label;

        step.append(marker, label);
        steps.appendChild(step);
    });

    const date = document.createElement("p");
    date.textContent = `Placed: ${new Date(order.createdAt).toLocaleString()}`;

    const address = document.createElement("p");
    address.textContent = `Delivery address: ${order.address}`;

    const total = document.createElement("p");
    total.textContent = `Order total: ${formatPrice(order.total)}`;

    card.append(heading, status, steps, date, address, total);
    trackingResult.appendChild(card);
}

function renderOrderConfirmation(order) {
    orderConfirmation.replaceChildren();

    const heading = document.createElement("h2");
    heading.textContent = "Order placed successfully!";

    const orderId = document.createElement("p");
    orderId.className = "confirmation-order-id";
    orderId.textContent = `Order ID: ${order.id}`;

    const itemHeading = document.createElement("h3");
    itemHeading.textContent = "Items in your order";

    const itemList = document.createElement("ul");
    itemList.className = "confirmation-items";
    order.items.forEach(function (product) {
        const item = document.createElement("li");
        const quantity = formatWeight(product.quantityGrams);
        const subtotal = product.price * product.quantityGrams / 1000;
        item.textContent = `${product.name} — ${quantity} — ${formatPrice(subtotal)}`;
        itemList.appendChild(item);
    });

    const total = document.createElement("p");
    total.className = "confirmation-total";
    total.textContent = `Total: ${formatPrice(order.total)}`;

    const address = document.createElement("p");
    address.textContent = `Delivery address: ${order.address}`;

    const placed = document.createElement("p");
    placed.textContent = `Placed: ${new Date(order.createdAt).toLocaleString()}`;

    orderConfirmation.append(heading, orderId, itemHeading, itemList, total, address, placed);
    orderConfirmation.hidden = false;
}

function renderCart() {
    const items = cartStorage.getItems();
    cartItems.replaceChildren();
    emptyCartMessage.hidden = items.length > 0;
    buyButton.disabled = items.length === 0;
    cartCount.textContent = items.length;

    let total = 0;

    items.forEach(function (product) {
        const item = document.createElement("article");
        item.className = "cart-item";
        item.dataset.productId = product.id;

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;

        const details = document.createElement("div");
        details.className = "cart-item-details";

        const name = document.createElement("h2");
        name.textContent = product.name;

        const unitPrice = document.createElement("p");
        unitPrice.textContent = `${formatPrice(product.price)} / kg`;

        const quantityLabel = document.createElement("label");
        quantityLabel.htmlFor = `cart-quantity-${product.id}`;
        quantityLabel.textContent = "Weight";

        const quantitySelect = document.createElement("select");
        quantitySelect.id = `cart-quantity-${product.id}`;
        quantitySelect.className = "cart-quantity";
        quantitySelect.setAttribute("aria-label", `Weight for ${product.name}`);

        const options = weightOptions.slice();
        if (!options.some(function (option) {
            return option.grams === product.quantityGrams;
        })) {
            options.push({
                grams: product.quantityGrams,
                label: formatWeight(product.quantityGrams)
            });
        }

        options.sort(function (first, second) {
            return first.grams - second.grams;
        });

        options.forEach(function (optionDetails) {
            const option = document.createElement("option");
            option.value = optionDetails.grams;
            option.textContent = optionDetails.label;
            option.selected = optionDetails.grams === product.quantityGrams;
            quantitySelect.appendChild(option);
        });

        const lineTotal = document.createElement("p");
        lineTotal.className = "cart-item-total";
        const productTotal = product.price * product.quantityGrams / 1000;
        lineTotal.textContent = `Subtotal: ${formatPrice(productTotal)}`;
        total += productTotal;

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "remove-from-cart";
        removeButton.textContent = "Remove";

        details.append(name, unitPrice, quantityLabel, quantitySelect, lineTotal, removeButton);
        item.append(image, details);
        cartItems.appendChild(item);
    });

    cartTotal.textContent = `Total: ${formatPrice(total)}`;
}

cartItems.addEventListener("change", function (event) {
    if (!event.target.matches(".cart-quantity")) {
        return;
    }

    const productId = Number(event.target.closest(".cart-item").dataset.productId);
    cartStorage.updateQuantity(productId, Number(event.target.value));
    orderMessage.textContent = "";
});

cartItems.addEventListener("click", function (event) {
    const removeButton = event.target.closest(".remove-from-cart");
    if (!removeButton) {
        return;
    }

    const productId = Number(removeButton.closest(".cart-item").dataset.productId);
    cartStorage.removeProduct(productId);
    orderMessage.textContent = "";
});

buyButton.addEventListener("click", function () {
    const items = cartStorage.getItems();
    if (items.length === 0) {
        orderMessage.textContent = "Your cart is empty. Add a product before buying.";
        return;
    }

    const total = items.reduce(function (sum, product) {
        return sum + product.price * product.quantityGrams / 1000;
    }, 0);
    const order = {
        id: `NS-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
        createdAt: new Date().toISOString(),
        status: "placed",
        address: deliveryAddressStorage.getSelectedAddress(),
        total: total,
        items: items
    };

    try {
        const orders = getOrders();
        orders.unshift(order);
        localStorage.setItem(ordersStorageKey, JSON.stringify(orders));
    } catch (error) {
        orderMessage.textContent = error.message || "Unable to save your order. Please try again.";
        return;
    }

    cartStorage.clear();
    trackOrderId.value = order.id;
    renderOrderConfirmation(order);
    renderOrder(order);
    orderMessage.textContent = `Order placed successfully! Your order ID is ${order.id}.`;
});

trackOrderForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const requestedId = trackOrderId.value.trim().toUpperCase();
    if (!requestedId) {
        return;
    }

    try {
        const order = getOrders().find(function (savedOrder) {
            return savedOrder.id.toUpperCase() === requestedId;
        });

        if (!order) {
            trackingResult.textContent = "We couldn't find an order with that ID on this device.";
            return;
        }

        renderOrder(order);
    } catch (error) {
        trackingResult.textContent = error.message;
    }
});

window.addEventListener("cartchange", renderCart);
window.addEventListener("storage", renderCart);

renderCart();
