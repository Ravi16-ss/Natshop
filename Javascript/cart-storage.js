const cartStorage = (function () {
    const storageKey = "natshop-cart";

    function getItems() {
        const savedItems = localStorage.getItem(storageKey);
        if (!savedItems) {
            return [];
        }

        try {
            const items = JSON.parse(savedItems);
            if (!Array.isArray(items)) {
                throw new TypeError("The saved cart must be a list of products.");
            }
            return items.map(function (item) {
                const unitWeightGrams = Number.isInteger(item.unitWeightGrams) && item.unitWeightGrams > 0
                    ? item.unitWeightGrams
                    : item.quantityGrams;
                const quantity = Number.isInteger(item.quantity) && item.quantity > 0
                    ? item.quantity
                    : 1;
                return Object.assign({}, item, {
                    unitWeightGrams: unitWeightGrams,
                    quantity: quantity,
                    quantityGrams: unitWeightGrams * quantity,
                    cartItemId: `${item.id}:${unitWeightGrams}`
                });
            });
        } catch (error) {
            localStorage.removeItem(storageKey);
            return [];
        }
    }

    function saveItems(items) {
        localStorage.setItem(storageKey, JSON.stringify(items));
        window.dispatchEvent(new Event("cartchange"));
    }

    function addProduct(product, quantityGrams) {
        if (!product || !Number.isInteger(quantityGrams) || quantityGrams <= 0) {
            throw new TypeError("A product and a positive weight are required.");
        }

        const items = getItems();
        const existingItem = items.find(function (item) {
            return item.id === product.id && item.unitWeightGrams === quantityGrams;
        });

        if (existingItem) {
            existingItem.quantity += 1;
            existingItem.quantityGrams = existingItem.unitWeightGrams * existingItem.quantity;
        } else {
            items.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                unitWeightGrams: quantityGrams,
                quantity: 1,
                quantityGrams: quantityGrams,
                cartItemId: `${product.id}:${quantityGrams}`
            });
        }

        saveItems(items);
    }

    function updateQuantity(cartItemId, quantity) {
        if (!Number.isInteger(quantity) || quantity <= 0) {
            throw new TypeError("Product quantity must be a positive whole number.");
        }

        const items = getItems();
        const item = items.find(function (product) {
            return product.cartItemId === cartItemId;
        });
        if (!item) {
            throw new Error("Cannot update a product that is not in the cart.");
        }

        item.quantity = quantity;
        item.quantityGrams = item.unitWeightGrams * quantity;
        saveItems(items);
    }

    function removeProduct(cartItemId) {
        saveItems(getItems().filter(function (item) {
            return item.cartItemId !== cartItemId;
        }));
    }

    function clear() {
        saveItems([]);
    }

    return {
        getItems: getItems,
        addProduct: addProduct,
        updateQuantity: updateQuantity,
        removeProduct: removeProduct,
        clear: clear
    };
})();
