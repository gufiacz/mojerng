function saveProgress() {

    localStorage.setItem("xp", String(xp));
    localStorage.setItem("level", String(level));

    localStorage.setItem(
        "xpMultiplier",
        String(xpMultiplier)
    );

    localStorage.setItem(
        "animationSpeed",
        String(animationSpeed)
    );

    localStorage.setItem(
        "coinsMultiplier",
        String(coinsMultiplier)
    );

    localStorage.setItem(
        "normalStreak",
        String(normalStreak)
    );

    localStorage.setItem(
        "coins",
        String(coins)
    );

    localStorage.setItem(
        "larpTokens",
        String(larpTokens)
    );

    localStorage.setItem(
        "activeCurrency",
        activeCurrency
    );

    localStorage.setItem(
        "unlockedAchievements",
        JSON.stringify(unlockedAchievements)
    );
}

function saveCurrency() {

    localStorage.setItem(
        "coins",
        String(coins)
    );

    localStorage.setItem(
        "larpTokens",
        String(larpTokens)
    );

    localStorage.setItem(
        "activeCurrency",
        activeCurrency
    );
}

function updateCurrencyUI() {

    coinsValue.textContent =
        Number(coins.toFixed(2));

    tokenValue.textContent =
        larpTokens;

    coinsButton.classList.toggle(
        "active",
        activeCurrency === "coins"
    );

    tokenButton.classList.toggle(
        "active",
        activeCurrency === "larpTokens"
    );

    coinsButton.classList.toggle(
        "blurred",
        activeCurrency !== "coins"
    );

    tokenButton.classList.toggle(
        "blurred",
        activeCurrency !== "larpTokens"
    );

    updateUpgradeButtons();
}

function showCurrencyGain(amount, type) {

    if (!currencyGain) return;

    const element =
        document.createElement("div");

    element.className =
        type === "coins"
            ? "currency-gain-animation"
            : "currency-gain-animation token-gain-animation";

    element.textContent =
        type === "coins"
            ? `+${amount} COINS`
            : `+${amount} LARP TOKEN${amount === 1 ? "" : "S"}`;

    currencyGain.innerHTML = "";

    currencyGain.appendChild(element);

    setTimeout(() => {

        if (element.parentNode === currencyGain) {
            element.remove();
        }

    }, 1000);
}

function addCoins(amount) {

    if (
        !Number.isFinite(amount) ||
        amount <= 0
    ) {
        return;
    }

    coins += amount;

    saveCurrency();

    updateCurrencyUI();

    showCurrencyGain(
        Number(amount.toFixed(2)),
        "coins"
    );
}

function addLarpTokens(amount) {

    if (
        !Number.isFinite(amount) ||
        amount <= 0
    ) {
        return;
    }

    amount = Math.floor(amount);

    larpTokens += amount;

    saveCurrency();

    updateCurrencyUI();

    showCurrencyGain(
        amount,
        "tokens"
    );
}

function getXPNeeded() {

    return 100 +
        (level - 1) * 50;
}

function updateXP() {

    const requiredXP =
        getXPNeeded();

    levelElement.textContent =
        level;

    xpElement.textContent =
        `${Math.floor(xp)} / ${requiredXP}`;

    xpFill.style.width =
        `${Math.min(
            (xp / requiredXP) * 100,
            100
        )}%`;

    updateUpgradeButtons();
}

function addXP(amount) {

    const multipliedAmount =
        Math.floor(
            amount * xpMultiplier
        );

    xp += multipliedAmount;

    while (
        xp >= getXPNeeded()
    ) {

        xp -= getXPNeeded();

        level++;
    }

    saveProgress();

    updateXP();
}

function getRarity(xpValue) {

    if (xpValue <= 99) {

        return {
            name: "Common",
            color: "#aaa"
        };
    }

    if (xpValue <= 199) {

        return {
            name: "Uncommon",
            color: "#55d66b"
        };
    }

    if (xpValue <= 299) {

        return {
            name: "Rare",
            color: "#4da6ff"
        };
    }

    if (xpValue <= 499) {

        return {
            name: "Epic",
            color: "#a855f7"
        };
    }

    if (xpValue <= 749) {

        return {
            name: "Legendary",
            color: "#ff9d00"
        };
    }

    if (xpValue <= 999) {

        return {
            name: "Mythic",
            color: "#ff3b3b"
        };
    }

    return {
        name: "Exclusive",
        color: "rainbow"
    };
}

function getUpgradeCount(type) {

    if (type === "xp") {

        return Math.round(
            (xpMultiplier - 1) * 10
        );
    }

    if (type === "speed") {

        return Math.round(
            (animationSpeed - 1) * 10
        );
    }

    if (type === "coins") {

        return Math.round(
            (coinsMultiplier - 1) * 10
        );
    }

    return 0;
}

function getUpgradeCost(type) {

    const upgradeCount =
        getUpgradeCount(type);

    const baseCost = {

        xp: 2,

        speed: 2,

        coins: 2
    };

    return (
        baseCost[type] +
        upgradeCount
    );
}

function updateUpgradeButtons() {

    const upgrades = [

        {
            button: xpUpgradeButton,
            costElement: xpUpgradeCost,
            type: "xp"
        },

        {
            button: speedUpgradeButton,
            costElement: speedUpgradeCost,
            type: "speed"
        },

        {
            button: document.getElementById(
                "coinsUpgradeButton"
            ),
            costElement: document.getElementById(
                "coinsUpgradeCost"
            ),
            type: "coins"
        }

    ];

    upgrades.forEach(
        upgrade => {

            if (
                !upgrade.button ||
                !upgrade.costElement
            ) {
                return;
            }

            const coinCost =
                getUpgradeCost(
                    upgrade.type
                );

            if (
                activeCurrency ===
                "larpTokens"
            ) {

                upgrade.costElement.textContent =
                    "1 TOKEN";

            } else {

                upgrade.costElement.textContent =
                    `${coinCost} COINS`;
            }

            let canBuy = false;

            if (
                activeCurrency ===
                "coins"
            ) {

                canBuy =
                    coins >= coinCost;
            }

            if (
                activeCurrency ===
                "larpTokens"
            ) {

                canBuy =
                    larpTokens >= 1;
            }

            upgrade.button.disabled =
                !canBuy;

            upgrade.button.classList.toggle(
                "cant-buy",
                !canBuy
            );
        }
    );
}

function updateUpgradeUI() {

    const xpText =
        xpMultiplier.toFixed(1) + "x";

    const speedText =
        animationSpeed.toFixed(1) + "x";

    const coinsText =
        coinsMultiplier.toFixed(1) + "x";

    if (xpMultiplierValue) {

        xpMultiplierValue.textContent =
            xpText;
    }

    if (speedValueElement) {

        speedValueElement.textContent =
            speedText;
    }

    if (coinsMultiplierValue) {

        coinsMultiplierValue.textContent =
            coinsText;
    }

    if (statXP) {

        statXP.textContent =
            xpText;
    }

    if (statSpeed) {

        statSpeed.textContent =
            speedText;
    }

    if (statCoins) {

        statCoins.textContent =
            coinsText;
    }

    updateUpgradeButtons();
}

function buyUpgrade(type) {

    const coinCost =
        getUpgradeCost(type);

    if (
        activeCurrency ===
        "coins"
    ) {

        if (
            coins < coinCost
        ) {
            return;
        }

        coins -= coinCost;
    }

    else if (
        activeCurrency ===
        "larpTokens"
    ) {

        if (
            larpTokens < 1
        ) {
            return;
        }

        larpTokens -= 1;
    }

    else {

        return;
    }

    if (
        type === "xp"
    ) {

        xpMultiplier =
            Number(
                (
                    xpMultiplier +
                    0.1
                ).toFixed(1)
            );
    }

    if (
        type === "speed"
    ) {

        animationSpeed =
            Number(
                (
                    animationSpeed +
                    0.1
                ).toFixed(1)
            );
    }

    if (
        type === "coins"
    ) {

        coinsMultiplier =
            Number(
                (
                    coinsMultiplier +
                    0.1
                ).toFixed(1)
            );
    }

    saveProgress();

    updateXP();

    updateUpgradeUI();

    updateCurrencyUI();
}
