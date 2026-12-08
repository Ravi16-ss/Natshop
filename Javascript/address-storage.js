const deliveryAddressStorage = (function () {
    const addressesKey = "natshop-addresses";
    const selectedAddressKey = "natshop-selected-address";
    const defaultAddress = "Chennai, Tamil Nadu, India";
    const addressSelect = document.querySelector("#delivery-address-select");
    const addAddressButton = document.querySelector("#add-address-button");
    const addressDialog = document.querySelector("#address-dialog");
    const addressForm = document.querySelector("#address-form");
    const newAddressInput = document.querySelector("#new-address");
    const addressStatus = document.querySelector("#address-status");
    const cancelAddressButton = document.querySelector("#cancel-address-button");

    function getAddresses() {
        let addresses;
        try {
            addresses = JSON.parse(localStorage.getItem(addressesKey) || "[]");
        } catch (error) {
            throw new Error("Saved addresses could not be read.");
        }

        if (!Array.isArray(addresses) || addresses.some(function (address) {
            return typeof address !== "string";
        })) {
            throw new Error("Saved address data is invalid.");
        }

        if (!addresses.length) {
            addresses = [defaultAddress];
            localStorage.setItem(addressesKey, JSON.stringify(addresses));
        }

        return addresses;
    }

    function getSelectedAddress() {
        const selected = localStorage.getItem(selectedAddressKey);
        const addresses = getAddresses();
        return addresses.includes(selected) ? selected : addresses[0];
    }

    function selectAddress(address) {
        if (!getAddresses().includes(address)) {
            throw new Error("Select a saved address.");
        }
        localStorage.setItem(selectedAddressKey, address);
        window.dispatchEvent(new Event("addresschange"));
    }

    function refreshAddressSelect() {
        if (!addressSelect) {
            return;
        }

        const selected = getSelectedAddress();
        addressSelect.replaceChildren();
        getAddresses().forEach(function (address) {
            const option = document.createElement("option");
            option.value = address;
            option.textContent = address;
            option.selected = address === selected;
            addressSelect.appendChild(option);
        });
    }

    function saveAddress(address) {
        const cleanedAddress = address.trim();
        if (!cleanedAddress) {
            throw new Error("Enter an address before saving.");
        }

        const addresses = getAddresses();
        const existing = addresses.find(function (savedAddress) {
            return savedAddress.toLowerCase() === cleanedAddress.toLowerCase();
        });
        const chosenAddress = existing || cleanedAddress;
        if (!existing) {
            addresses.push(chosenAddress);
            localStorage.setItem(addressesKey, JSON.stringify(addresses));
        }
        selectAddress(chosenAddress);
        refreshAddressSelect();
    }

    function changeSelectedAddress(address) {
        const cleanedAddress = address.trim();
        if (!cleanedAddress) {
            throw new Error("Enter an address before saving.");
        }

        const addresses = getAddresses();
        const selectedAddress = getSelectedAddress();
        const existingAddress = addresses.find(function (savedAddress) {
            return savedAddress.toLowerCase() === cleanedAddress.toLowerCase();
        });
        const replacementAddress = existingAddress || cleanedAddress;
        const updatedAddresses = [];

        addresses.forEach(function (savedAddress) {
            const updatedAddress = savedAddress === selectedAddress ? replacementAddress : savedAddress;
            if (!updatedAddresses.some(function (addressItem) {
                return addressItem.toLowerCase() === updatedAddress.toLowerCase();
            })) {
                updatedAddresses.push(updatedAddress);
            }
        });

        localStorage.setItem(addressesKey, JSON.stringify(updatedAddresses));
        localStorage.setItem(selectedAddressKey, replacementAddress);
        window.dispatchEvent(new Event("addresschange"));
        refreshAddressSelect();
    }

    if (addressSelect) {
        refreshAddressSelect();
        addressSelect.addEventListener("change", function () {
            selectAddress(addressSelect.value);
        });

        if (addAddressButton && addressDialog && addressForm && newAddressInput && addressStatus && cancelAddressButton) {
            addAddressButton.addEventListener("click", function () {
                addressStatus.textContent = "";
                newAddressInput.value = "";
                addressDialog.showModal();
                newAddressInput.focus();
            });

            cancelAddressButton.addEventListener("click", function () {
                addressDialog.close();
            });

            addressForm.addEventListener("submit", function (event) {
                event.preventDefault();
                try {
                    saveAddress(newAddressInput.value);
                    addressDialog.close();
                } catch (error) {
                    addressStatus.textContent = error.message;
                }
            });
        }

        window.addEventListener("storage", refreshAddressSelect);
    }

    return {
        getSelectedAddress: getSelectedAddress,
        getAddresses: getAddresses,
        changeSelectedAddress: changeSelectedAddress
    };
})();
