const accountStorage = (function () {
    const accountsKey = "natshop-accounts";
    const currentUserKey = "natshop-current-user";
    const hashIterations = 150000;

    function getAccounts() {
        let accounts;
        try {
            accounts = JSON.parse(localStorage.getItem(accountsKey) || "[]");
        } catch (error) {
            throw new Error("Saved account data could not be read.");
        }

        if (!Array.isArray(accounts) || accounts.some(function (account) {
            return !account || typeof account.email !== "string" ||
                typeof account.name !== "string" || typeof account.salt !== "string" ||
                typeof account.passwordHash !== "string";
        })) {
            throw new Error("Saved account data is invalid.");
        }

        return accounts;
    }

    function bytesToHex(bytes) {
        return Array.from(bytes).map(function (byte) {
            return byte.toString(16).padStart(2, "0");
        }).join("");
    }

    function hexToBytes(hex) {
        const bytes = new Uint8Array(hex.length / 2);
        for (let index = 0; index < bytes.length; index += 1) {
            bytes[index] = Number.parseInt(hex.slice(index * 2, index * 2 + 2), 16);
        }
        return bytes;
    }

    async function hashPassword(password, salt) {
        if (!window.crypto || !window.crypto.subtle) {
            throw new Error("Password hashing needs a secure browser context. Open this site on localhost or HTTPS.");
        }

        const passwordKey = await window.crypto.subtle.importKey(
            "raw",
            new TextEncoder().encode(password),
            "PBKDF2",
            false,
            ["deriveBits"]
        );
        const hash = await window.crypto.subtle.deriveBits({
            name: "PBKDF2",
            salt: salt,
            iterations: hashIterations,
            hash: "SHA-256"
        }, passwordKey, 256);

        return bytesToHex(new Uint8Array(hash));
    }

    function matchesHash(first, second) {
        if (first.length !== second.length) {
            return false;
        }

        let difference = 0;
        for (let index = 0; index < first.length; index += 1) {
            difference |= first.charCodeAt(index) ^ second.charCodeAt(index);
        }
        return difference === 0;
    }

    async function createAccount(name, email, password) {
        const cleanedName = name.trim();
        const cleanedEmail = email.trim().toLowerCase();
        const accounts = getAccounts();

        if (accounts.some(function (account) {
            return account.email === cleanedEmail;
        })) {
            throw new Error("An account with this email already exists. Please log in.");
        }

        const salt = window.crypto.getRandomValues(new Uint8Array(16));
        accounts.push({
            name: cleanedName,
            email: cleanedEmail,
            salt: bytesToHex(salt),
            passwordHash: await hashPassword(password, salt)
        });
        localStorage.setItem(accountsKey, JSON.stringify(accounts));
    }

    async function login(email, password) {
        const cleanedEmail = email.trim().toLowerCase();
        const account = getAccounts().find(function (savedAccount) {
            return savedAccount.email === cleanedEmail;
        });

        if (!account) {
            throw new Error("Email or password is incorrect.");
        }

        const submittedHash = await hashPassword(password, hexToBytes(account.salt));
        if (!matchesHash(account.passwordHash, submittedHash)) {
            throw new Error("Email or password is incorrect.");
        }

        localStorage.setItem(currentUserKey, JSON.stringify({
            name: account.name,
            email: account.email
        }));
    }

    return {
        createAccount: createAccount,
        login: login
    };
})();
