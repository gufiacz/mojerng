
if (xpUpgradeButton) {
    xpUpgradeButton.addEventListener("click", () => {
        buyUpgrade("xp");
    });
}

if (speedUpgradeButton) {
    speedUpgradeButton.addEventListener("click", () => {
        buyUpgrade("speed");
    });
}

const coinsUpgradeButton = document.getElementById("coinsUpgradeButton");

if (coinsUpgradeButton) {
    coinsUpgradeButton.addEventListener("click", () => {
        buyUpgrade("coins");
    });
}

coinsButton.addEventListener("click", event => {
    event.stopPropagation();

    activeCurrency =
        activeCurrency === "coins" ? "larpTokens" : "coins";

    saveCurrency();
    updateCurrencyUI();
});

tokenButton.addEventListener("click", event => {
    event.stopPropagation();

    activeCurrency =
        activeCurrency === "larpTokens" ? "coins" : "larpTokens";

    saveCurrency();
    updateCurrencyUI();
});

document.getElementById("resetButton").addEventListener(
    "click",
    resetProgress
);

// ROLL SYSTEM
button.addEventListener("click", () => {

    if (button.disabled) return;

    const number = rollNumber();

    button.disabled = true;

    achievementElement.innerHTML = "";

    digits.forEach(digit => {
        digit.classList.remove("drop");
        digit.textContent = "";
    });

    rollRarity.classList.remove("visible");

    digits.forEach(digit => {
        void digit.offsetWidth;
    });

    const numberString = number.toString();

    const baseDuration = 1000 / animationSpeed;
    const digitDelay = 1000 / animationSpeed;

    digits.forEach(digit => {
        digit.style.setProperty(
            "--animation-duration",
            `${baseDuration}ms`
        );
    });

    numberString.split("").forEach((digit, index) => {
        const element = digits[index];

        element.textContent = digit;

        setTimeout(() => {
            element.classList.add("drop");
        }, digitDelay + index * digitDelay);
    });

    const animationTime =
        numberString.length === 1
            ? 2200 / animationSpeed
            : numberString.length === 2
                ? 3200 / animationSpeed
                : 4200 / animationSpeed;

    setTimeout(() => {

        const achievementIds = getAchievements(number);

        const foundAchievements = achievementIds
            .map(id =>
                achievements.find(achievement =>
                    achievement.id === id
                )
            )
            .filter(Boolean);

        const rarity = getNumberRarity(
            number,
            achievementIds
        );

        const backOnTrack = checkBackOnTrack(rarity);

        if (backOnTrack) {
            const achievement = achievements.find(
                item => item.id === "backOnTrack"
            );

            if (
                achievement &&
                !foundAchievements.some(
                    item => item.id === "backOnTrack"
                )
            ) {
                foundAchievements.push(achievement);
            }
        }

        // DAILY QUESTS
        if (typeof updateDailyQuests === "function") {

            updateDailyQuests("rolls", 1);

            if (rarity === "Normal") {
                updateDailyQuests("normal", 1);
            }

            if (rarity === "Rare") {
                updateDailyQuests("rare", 1);
            }

            if (rarity === "Ultra Rare") {
                updateDailyQuests("ultra", 1);
            }
        }

        // COINS
        let baseCoins = 0;

        if (rarity === "Normal") {
            baseCoins = 1;
        }

        if (rarity === "Rare") {
            baseCoins = 2;
        }

        if (rarity === "Ultra Rare") {
            baseCoins = 5;
        }

        if (baseCoins > 0) {
            const coinReward = baseCoins * coinsMultiplier;
            addCoins(coinReward);
        }

        // ULTRA RARE TOKEN
        if (rarity === "Ultra Rare") {
            addLarpTokens(1);
        }

        showRollRarity(rarity);

        const achievementDelay = showAchievements(
            foundAchievements
        );

        const achievementAnimationTime = 500 / animationSpeed;

        setTimeout(() => {

            unlockAchievements(foundAchievements);

            addXP(10);

            foundAchievements.forEach(achievement => {
                addXP(achievement.xp);
            });

            saveProgress();

            updateXP();
            updateUpgradeUI();
            updateCurrencyUI();

            button.disabled = false;

        }, achievementDelay + achievementAnimationTime);

    }, animationTime);
});

// ACHIEVEMENT INDEX
indexButton.addEventListener("click", () => {
    refreshIndexData();
    indexOverlay.classList.add("open");
});

refreshIndex.addEventListener("click", () => {
    refreshIndexData();
});

closeIndex.addEventListener("click", () => {
    indexOverlay.classList.remove("open");
});

indexOverlay.addEventListener("click", event => {
    if (event.target === indexOverlay) {
        indexOverlay.classList.remove("open");
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        indexOverlay.classList.remove("open");
    }
});

achievementSearch.addEventListener("input", renderIndex);

// INITIAL UI
updateXP();
updateUpgradeUI();
updateCurrencyUI();
refreshIndexData();
