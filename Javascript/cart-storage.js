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
            return items;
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
            return item.id === product.id;
        });

        if (existingItem) {
            existingItem.quantityGrams += quantityGrams;
        } else {
            items.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantityGrams: quantityGrams
            });
        }

        saveItems(items);
    }

    function updateQuantity(productId, quantityGrams) {
        if (!Number.isInteger(quantityGrams) || quantityGrams <= 0) {
            throw new TypeError("Product weight must be a positive number of grams.");
        }

        const items = getItems();
        const item = items.find(function (product) {
            return product.id === productId;
        });
        if (!item) {
            throw new Error("Cannot update a product that is not in the cart.");
        }

        item.quantityGrams = quantityGrams;
        saveItems(items);
    }

    function removeProduct(productId) {
        saveItems(getItems().filter(function (item) {
            return item.id !== productId;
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
