function resetProgress() {

    const confirmed =
        confirm(
            "Are you sure you want to reset everything?"
        );

    if (!confirmed) {
        return;
    }

    xp = 0;
    level = 1;

    xpMultiplier = 1;
    animationSpeed = 1;
    coinsMultiplier = 1;

    normalStreak = 0;

    coins = 0;
    larpTokens = 0;

    activeCurrency = "coins";

    unlockedAchievements = [];

    localStorage.removeItem("xp");
    localStorage.removeItem("level");
    localStorage.removeItem("xpMultiplier");
    localStorage.removeItem("animationSpeed");
    localStorage.removeItem("coinsMultiplier");
    localStorage.removeItem("normalStreak");
    localStorage.removeItem("coins");
    localStorage.removeItem("larpTokens");
    localStorage.removeItem("activeCurrency");
    localStorage.removeItem("unlockedAchievements");
    localStorage.removeItem("luck");

    achievementElement.innerHTML = "";

    rollRarity.textContent = "";
    rollRarity.className = "";

    button.disabled = false;

    digits.forEach(
        digit => {

            digit.classList.remove("drop");

            digit.textContent = "";

            digit.style.removeProperty(
                "--animation-duration"
            );
        }
    );

    achievementSearch.value = "";

    indexOverlay.classList.remove("open");

    updateXP();

    updateUpgradeUI();

    updateCurrencyUI();

    renderIndex();
}

if (xpUpgradeButton) {

    xpUpgradeButton.addEventListener(
        "click",
        () => buyUpgrade("xp")
    );
}

if (speedUpgradeButton) {

    speedUpgradeButton.addEventListener(
        "click",
        () => buyUpgrade("speed")
    );
}

const coinsUpgradeButton =
    document.getElementById(
        "coinsUpgradeButton"
    );

if (coinsUpgradeButton) {

    coinsUpgradeButton.addEventListener(
        "click",
        () => buyUpgrade("coins")
    );
}

coinsButton.addEventListener(
    "click",
    event => {

        event.stopPropagation();

        if (
            activeCurrency === "coins"
        ) {

            activeCurrency =
                "larpTokens";

        } else {

            activeCurrency =
                "coins";
        }

        saveCurrency();

        updateCurrencyUI();
    }
);

tokenButton.addEventListener(
    "click",
    event => {

        event.stopPropagation();

        if (
            activeCurrency === "larpTokens"
        ) {

            activeCurrency =
                "coins";

        } else {

            activeCurrency =
                "larpTokens";
        }

        saveCurrency();

        updateCurrencyUI();
    }
);

document
    .getElementById("resetButton")
    .addEventListener(
        "click",
        resetProgress
    );

button.addEventListener(
    "click",
    () => {

        if (button.disabled) {
            return;
        }

        const number =
            rollNumber();

        button.disabled = true;

        achievementElement.innerHTML = "";

        digits.forEach(
            digit => {

                digit.classList.remove("drop");

                digit.textContent = "";
            }
        );

        rollRarity.classList.remove(
            "visible"
        );

        digits.forEach(
            digit => {
                void digit.offsetWidth;
            }
        );

        const numberString =
            number.toString();

        const baseDuration =
            1000 /
            animationSpeed;

        const digitDelay =
            1000 /
            animationSpeed;

        digits.forEach(
            digit => {

                digit.style.setProperty(
                    "--animation-duration",
                    `${baseDuration}ms`
                );
            }
        );

        numberString
            .split("")
            .forEach(
                (digit, index) => {

                    const element =
                        digits[index];

                    element.textContent =
                        digit;

                    setTimeout(
                        () => {

                            element.classList.add(
                                "drop"
                            );

                        },

                        digitDelay +
                        index *
                        digitDelay
                    );
                }
            );

        const animationTime =
            numberString.length === 1
                ? 2200 / animationSpeed
                : numberString.length === 2
                    ? 3200 / animationSpeed
                    : 4200 / animationSpeed;

        setTimeout(
            () => {

                const achievementIds =
                    getAchievements(number);

                const foundAchievements =
                    achievementIds
                        .map(
                            id =>
                                achievements.find(
                                    achievement =>
                                        achievement.id === id
                                )
                        )
                        .filter(Boolean);

                const rarity =
                    getNumberRarity(
                        number,
                        achievementIds
                    );

                const backOnTrack =
                    checkBackOnTrack(rarity);

                if (backOnTrack) {

                    const achievement =
                        achievements.find(
                            item =>
                                item.id ===
                                "backOnTrack"
                        );

                    if (
                        achievement &&
                        !foundAchievements.some(
                            item =>
                                item.id ===
                                "backOnTrack"
                        )
                    ) {

                        foundAchievements.push(
                            achievement
                        );
                    }
                }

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

                    const coinReward =
                        baseCoins *
                        coinsMultiplier;

                    addCoins(
                        coinReward
                    );
                }

                if (
                    rarity === "Ultra Rare"
                ) {

                    addLarpTokens(1);
                }

                showRollRarity(rarity);

                const achievementDelay =
                    showAchievements(
                        foundAchievements
                    );

                const achievementAnimationTime =
                    500 /
                    animationSpeed;

                setTimeout(
                    () => {

                        unlockAchievements(
                            foundAchievements
                        );

                        addXP(10);

                        foundAchievements.forEach(
                            achievement => {

                                addXP(
                                    achievement.xp
                                );
                            }
                        );

                        saveProgress();

                        updateXP();

                        updateUpgradeUI();

                        updateCurrencyUI();

                        button.disabled =
                            false;

                    },

                    achievementDelay +
                    achievementAnimationTime
                );

            },

            animationTime
        );
    }
);

indexButton.addEventListener(
    "click",
    () => {

        refreshIndexData();

        indexOverlay.classList.add(
            "open"
        );
    }
);

refreshIndex.addEventListener(
    "click",
    () => {

        refreshIndexData();
    }
);

closeIndex.addEventListener(
    "click",
    () => {

        indexOverlay.classList.remove(
            "open"
        );
    }
);

indexOverlay.addEventListener(
    "click",
    event => {

        if (
            event.target ===
            indexOverlay
        ) {

            indexOverlay.classList.remove(
                "open"
            );
        }
    }
);

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key ===
            "Escape"
        ) {

            indexOverlay.classList.remove(
                "open"
            );
        }
    }
);

achievementSearch.addEventListener(
    "input",
    renderIndex
);

updateXP();

updateUpgradeUI();

updateCurrencyUI();

refreshIndexData();
