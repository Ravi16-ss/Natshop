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
        const quantity = product.quantity
            ? `${formatWeight(product.unitWeightGrams)} × ${product.quantity}`
            : formatWeight(product.quantityGrams);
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

    const viewOrders = document.createElement("a");
    viewOrders.className = "view-orders-link";
    viewOrders.href = "orders.html";
    viewOrders.textContent = "View all orders";

    orderConfirmation.append(heading, orderId, itemHeading, itemList, total, address, placed, viewOrders);
    orderConfirmation.hidden = false;
}

function renderCart() {
    const items = cartStorage.getItems();
    cartItems.replaceChildren();
    emptyCartMessage.hidden = items.length > 0;
    buyButton.disabled = items.length === 0;
    cartCount.textContent = items.reduce(function (count, product) {
        return count + product.quantity;
    }, 0);

    let total = 0;

    items.forEach(function (product) {
        const item = document.createElement("article");
        item.className = "cart-item";
        item.dataset.cartItemId = product.cartItemId;

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;

        const details = document.createElement("div");
        details.className = "cart-item-details";

        const name = document.createElement("h2");
        name.textContent = product.name;

        const unitPrice = document.createElement("p");
        unitPrice.textContent = `${formatPrice(product.price)} / kg`;

        const quantityLabel = document.createElement("p");
        quantityLabel.className = "cart-quantity-label";
        quantityLabel.textContent = `Weight per item: ${formatWeight(product.unitWeightGrams)}`;

        const quantityControls = document.createElement("div");
        quantityControls.className = "cart-quantity-controls";
        quantityControls.setAttribute("aria-label", `Quantity for ${product.name}`);

        const decreaseButton = document.createElement("button");
        decreaseButton.type = "button";
        decreaseButton.className = "cart-quantity-decrease";
        decreaseButton.textContent = "−";
        decreaseButton.setAttribute("aria-label", `Decrease ${product.name} quantity`);
        decreaseButton.disabled = product.quantity <= 1;

        const quantity = document.createElement("span");
        quantity.className = "cart-quantity";
        quantity.setAttribute("aria-live", "polite");
        quantity.textContent = product.quantity;

        const increaseButton = document.createElement("button");
        increaseButton.type = "button";
        increaseButton.className = "cart-quantity-increase";
        increaseButton.textContent = "+";
        increaseButton.setAttribute("aria-label", `Increase ${product.name} quantity`);

        quantityControls.append(decreaseButton, quantity, increaseButton);

        const lineTotal = document.createElement("p");
        lineTotal.className = "cart-item-total";
        const productTotal = product.price * product.quantityGrams / 1000;
        lineTotal.textContent = `Subtotal: ${formatPrice(productTotal)}`;
        total += productTotal;

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "remove-from-cart";
        removeButton.textContent = "Remove";

        details.append(name, unitPrice, quantityLabel, quantityControls, lineTotal, removeButton);
        item.append(image, details);
        cartItems.appendChild(item);
    });

    cartTotal.textContent = `Total: ${formatPrice(total)}`;
}

cartItems.addEventListener("click", function (event) {
    const quantityButton = event.target.closest(".cart-quantity-decrease, .cart-quantity-increase");
    if (quantityButton) {
        const cartItemId = quantityButton.closest(".cart-item").dataset.cartItemId;
        const product = cartStorage.getItems().find(function (item) {
            return item.cartItemId === cartItemId;
        });
        const adjustment = quantityButton.classList.contains("cart-quantity-increase") ? 1 : -1;

        if (product && product.quantity + adjustment >= 1) {
            cartStorage.updateQuantity(cartItemId, product.quantity + adjustment);
            orderMessage.textContent = "";
        }
        return;
    }

    const removeButton = event.target.closest(".remove-from-cart");
    if (!removeButton) {
        return;
    }

    const cartItemId = removeButton.closest(".cart-item").dataset.cartItemId;
    cartStorage.removeProduct(cartItemId);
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
