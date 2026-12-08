const ordersList = document.querySelector("#orders-list");
const ordersMessage = document.querySelector("#orders-message");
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

function formatDeliveryDate(dateString) {
    const parts = dateString.split("-").map(Number);
    return new Date(parts[0], parts[1] - 1, parts[2]).toLocaleDateString(undefined, {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}

function getOrders() {
    try {
        const orders = JSON.parse(localStorage.getItem(ordersStorageKey) || "[]");
        if (!Array.isArray(orders)) {
            throw new TypeError("Saved orders must be a list.");
        }
        return orders;
    } catch (error) {
        throw new Error("Saved order data could not be read.");
    }
}

function renderTracking(order, details) {
    const currentStatusIndex = orderStatuses.findIndex(function (status) {
        return status.id === order.status;
    });
    const activeStatusIndex = currentStatusIndex < 0 ? 0 : currentStatusIndex;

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

    details.append(status, steps);
}

function renderOrders() {
    ordersList.replaceChildren();

    let orders;
    try {
        orders = getOrders();
    } catch (error) {
        ordersMessage.textContent = error.message;
        return;
    }

    if (orders.length === 0) {
        ordersMessage.textContent = "You haven't placed any orders yet.";
        return;
    }

    ordersMessage.textContent = "";
    orders.forEach(function (order) {
        const card = document.createElement("article");
        card.className = "order-card";

        const heading = document.createElement("div");
        heading.className = "order-card-heading";

        const title = document.createElement("h2");
        title.textContent = `Order ${order.id}`;

        const date = document.createElement("p");
        date.textContent = `Placed: ${new Date(order.createdAt).toLocaleString()}`;
        heading.append(title, date);

        const itemList = document.createElement("ul");
        itemList.className = "order-items";
        (Array.isArray(order.items) ? order.items : []).forEach(function (product) {
            const item = document.createElement("li");
            const quantity = product.quantity && product.unitWeightGrams
                ? `${formatWeight(product.unitWeightGrams)} × ${product.quantity}`
                : formatWeight(product.quantityGrams);
            const totalWeight = product.quantityGrams || product.unitWeightGrams * product.quantity;
            const subtotal = product.price * totalWeight / 1000;
            item.textContent = `${product.name} — ${quantity} — ${formatPrice(subtotal)}`;
            itemList.appendChild(item);
        });

        const total = document.createElement("p");
        total.className = "order-total";
        total.textContent = `Total: ${formatPrice(order.total)}`;

        const address = document.createElement("p");
        address.textContent = `Delivery address: ${order.address}`;

        if (typeof order.estimatedDelivery === "string") {
            const delivery = document.createElement("p");
            delivery.textContent = `Estimated delivery: ${formatDeliveryDate(order.estimatedDelivery)}`;
            card.append(heading, itemList, total, address, delivery);
        } else {
            card.append(heading, itemList, total, address);
        }

        const trackButton = document.createElement("button");
        trackButton.type = "button";
        trackButton.className = "track-order-button";
        trackButton.setAttribute("aria-expanded", "false");
        trackButton.textContent = "Track Order";

        const trackingDetails = document.createElement("section");
        trackingDetails.className = "order-tracking-details";
        trackingDetails.hidden = true;
        trackingDetails.setAttribute("aria-label", `Tracking details for order ${order.id}`);
        renderTracking(order, trackingDetails);

        card.append(trackButton, trackingDetails);
        ordersList.appendChild(card);
    });
}

ordersList.addEventListener("click", function (event) {
    const trackButton = event.target.closest(".track-order-button");
    if (!trackButton) {
        return;
    }

    const trackingDetails = trackButton.nextElementSibling;
    trackingDetails.hidden = !trackingDetails.hidden;
    trackButton.setAttribute("aria-expanded", String(!trackingDetails.hidden));
    trackButton.textContent = trackingDetails.hidden ? "Track Order" : "Hide Tracking";
});

window.addEventListener("storage", function (event) {
    if (event.key === ordersStorageKey || event.key === null) {
        renderOrders();
    }
});

renderOrders();
