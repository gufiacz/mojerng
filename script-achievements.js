function getAchievements(number) {

    const found = [];

    const numberString =
        String(number);

    const digitValues =
        [...numberString].map(Number);

    const add = id => {

        if (!found.includes(id)) {
            found.push(id);
        }
    };

    const contains = value =>
        numberString.includes(
            String(value)
        );

    const digitSum =
        digitValues.reduce(
            (sum, digit) =>
                sum + digit,
            0
        );

    if (
        number === 1 ||
        number === 2
    ) {
        add("baby");
    }

    if (
        number >= 3 &&
        number <= 6
    ) {
        add("child");
    }

    if (
        number >= 7 &&
        number <= 10
    ) {
        add("toddler");
    }

    if (
        number >= 1 &&
        number <= 9
    ) {
        add("singleDigit");
    }

    if (
        number >= 10 &&
        number <= 99
    ) {
        add("doubleDigits");
    }

    if (
        number >= 10 &&
        number % 10 === 0
    ) {
        add("zeroEnd");
    }

    if (contains("10")) {
        add("perfectTen");
    }

    if (contains("00")) {
        add("doubleZero");
    }

    const allDigitsBelowFive =
        digitValues.length > 1 &&
        digitValues.every(
            digit => digit < 5
        );

    if (allDigitsBelowFive) {
        add("lowBall");
    }

    if (
        digitSum < 5 &&
        number >= 10
    ) {
        add("ultraLowBall");
    }

    if (digitSum > 20) {
        add("ultraHighBall");
    }

    for (
        let i = 0;
        i < digitValues.length - 1;
        i++
    ) {

        const first =
            digitValues[i];

        const second =
            digitValues[i + 1];

        const sum =
            first + second;

        const difference =
            Math.abs(
                first - second
            );

        if (
            first === second
        ) {
            add("doubleTrouble");
        }

        if (
            difference === 5
        ) {
            add("highFive");
        }

        if (
            difference === 9
        ) {
            add("maximumGap");
        }

        if (
            sum === 5
        ) {
            add("highFiveSum");
        }

        if (
            sum === 9
        ) {
            add("luckySum");
        }

        if (
            sum === 10
        ) {
            add("perfectSum");
        }

        if (
            sum === 15
        ) {
            add("perfectFifteen");
        }

        if (
            (
                first === second * 2 &&
                second !== 0
            )
            ||
            (
                second === first * 2 &&
                first !== 0
            )
        ) {
            add("doubleDown");
        }
    }

    if (
        number >= 39 &&
        number <= 69
    ) {
        add("facebookFan");
    }

    if (
        number >= 70 &&
        number <= 99
    ) {
        add("grandpa");
    }

    if (
        number >= 11 &&
        number <= 18
    ) {
        add("teenager");
    }

    if (
        number >= 25 &&
        number % 100 === 25
    ) {
        add("quarter");
    }

    if (
        number >= 50 &&
        number % 100 === 50
    ) {
        add("halfwayThere");
    }

    if (
        number >= 75 &&
        number % 100 === 75
    ) {
        add("threeQuarters");
    }

    if (
        number >= 99 &&
        number % 100 === 99
    ) {
        add("soClose");
    }

    if (number === 40) {
        add("boomer");
    }

    if (number === 99) {
        add("earlyMaximum");
    }

    if (number === 77) {
        add("luckyDouble");
    }

    if (number === 88) {
        add("doubleEight");
    }

    if (number === 999) {
        add("maximum");
    }

    if (number === 314) {
        add("pi");
    }

    if (number === 100) {
        add("firstCentury");
    }

    if (number === 777) {
        add("casino");
    }

    if (number === 339) {
        add("wrapik");
    }

    if (
       number === 404 || 
       number === 303
    ) {
        add("error");
    }

    if (number === 34) {
        add("larpcio");
    }

    if (
        number === 365 ||
        number === 366
    ) {
        add("calendar");
    }

    if (
        contains("14") ||
        contains("41")
    ) {
        add("mirror");
    }

    if (contains("13")) {
        add("unluckyThirteen");
    }

    if (contains("61")) {
        add("sixtyOne");
    }

    if (contains("67")) {
        add("sixtySeven");
    }

    if (contains("69")) {
        add("nice");
    }

    if (contains("37")) {
        add("thePrime");
    }

    if (contains("42")) {
        add("fortyTwo");
    }

    if (contains("55")) {
        add("fiftyFive");
    }

    if (
        contains("88") ||
        contains("84") ||
        contains("48")
    ) {
        add("mirrorEight");
    }

    if (
        number !== 314 &&
        number >= 100 &&
        number <= 999 &&
        numberString.includes("1") &&
        numberString.includes("4") &&
        numberString.includes("3")
    ) {
        add("applePi");
    }

    if (
        digitValues.length === 3 &&
        digitValues[0] === digitValues[2]
    ) {
        add("firstLast");
    }

    if (
        digitValues.length === 3 &&
        (
            (
                digitValues[1] ===
                    digitValues[0] + 1 &&
                digitValues[2] ===
                    digitValues[1] + 1
            )
            ||
            (
                digitValues[1] ===
                    digitValues[0] - 1 &&
                digitValues[2] ===
                    digitValues[1] - 1
            )
        )
    ) {

        add("stepByStep");

        add("consecutive");
    }

    for (
        let i = 0;
        i < digitValues.length - 1;
        i++
    ) {

        const first =
            digitValues[i];

        const second =
            digitValues[i + 1];

        if (
            Math.abs(
                first - second
            ) === 1
        ) {

            add("consecutive");

            break;
        }
    }

    if (
        digitValues.length === 3 &&
        digitValues[1] === 0
    ) {
        add("blackHole");
    }

    if (
        number >= 100 &&
        number <= 999 &&
        digitValues.length === 3 &&
        digitValues[0] === digitValues[1] &&
        digitValues[1] === digitValues[2]
    ) {
        add("tripleTrouble");
    }

    if (
        number >= 200 &&
        number <= 999 &&
        number % 100 === 0
    ) {
        add("century");
    }
if (
    number === 66 ||
    number === 666
) {
    add("demonic");
}

if (
    [112, 911, 997, 998, 999].includes(number)
) {
    add("emergency");
}

if (
    number === 123 ||
    number === 321
) {
    add("soSimple");
}

if (number % 10 === 5) {
    add("semiEnd");
}

if (number === 9) {
    add("lewandowski");
}

if (number === 456) {
    add("squidGame");
}

if (number === 797) {
    add("gufiak");
}

    return [
        ...new Set(found)
    ];
}

function getNumberRarity(
    number,
    achievementIds
) {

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

    const rarityAchievements =
        foundAchievements.filter(
            achievement =>
                achievement.id !== "backOnTrack"
        );

    const hasHighRarity =
        rarityAchievements.some(
            achievement => {

                const rarity =
                    getRarity(
                        achievement.xp
                    ).name;

                return (
                    rarity === "Legendary" ||
                    rarity === "Mythic" ||
                    rarity === "Exclusive"
                );
            }
        );

    if (hasHighRarity) {
        return "Ultra Rare";
    }

    const hasEpic =
        rarityAchievements.some(
            achievement =>
                getRarity(
                    achievement.xp
                ).name === "Epic"
        );

    if (
        hasEpic ||
        rarityAchievements.length >= 2
    ) {
        return "Rare";
    }

    return "Normal";
}

function getRarityColor(rarity) {

    if (rarity === "Ultra Rare") {
        return "rarity-ultra";
    }

    if (rarity === "Rare") {
        return "rarity-rare";
    }

    return "rarity-normal";
}

function showRollRarity(rarity) {

    rollRarity.textContent =
        rarity.toUpperCase();

    rollRarity.className =
        getRarityColor(rarity);

    rollRarity.classList.add("visible");
}

function rollNumber() {

    const array =
        new Uint32Array(1);

    crypto.getRandomValues(array);

    return (
        array[0] % 999
    ) + 1;
}

function checkBackOnTrack(rarity) {

    if (rarity === "Normal") {

        normalStreak++;

        saveProgress();

        return false;
    }

    if (
        normalStreak >= 3 &&
        (
            rarity === "Rare" ||
            rarity === "Ultra Rare"
        )
    ) {

        normalStreak = 0;

        saveProgress();

        return true;
    }

    normalStreak = 0;

    saveProgress();

    return false;
}

function unlockAchievements(
    foundAchievements
) {

    let changed = false;

    foundAchievements.forEach(
        achievement => {

            if (
                !unlockedAchievements.includes(
                    achievement.id
                )
            ) {

                unlockedAchievements.push(
                    achievement.id
                );

                changed = true;
            }
        }
    );

    if (changed) {
        saveProgress();
    }

    renderIndex();
}

function updateIndexStats() {

    indexStats.textContent =
        `${unlockedAchievements.length} / ${achievements.length} Achievements Unlocked`;
}

function renderIndex() {

    indexList.innerHTML = "";

    updateIndexStats();

    const search =
        achievementSearch.value
            .trim()
            .toLowerCase();

    const sortedAchievements =
        [...achievements].sort(
            (a, b) =>
                a.xp - b.xp
        );

    const filteredAchievements =
        sortedAchievements.filter(
            achievement => {

                if (!search) {
                    return true;
                }

                return (
                    achievement.name
                        .toLowerCase()
                        .includes(search)
                    ||
                    achievement.description
                        .toLowerCase()
                        .includes(search)
                    ||
                    getRarity(
                        achievement.xp
                    ).name
                        .toLowerCase()
                        .includes(search)
                );
            }
        );

    if (
        filteredAchievements.length === 0
    ) {

        indexList.innerHTML = `
            <div class="index-no-results">
                No achievements found.
            </div>
        `;

        return;
    }

    filteredAchievements.forEach(
        (achievement, index) => {

            const unlocked =
                unlockedAchievements.includes(
                    achievement.id
                );

            const rarity =
                getRarity(
                    achievement.xp
                );

            const item =
                document.createElement("div");

            item.className =
                "index-achievement";

            if (!unlocked) {
                item.classList.add("locked");
            }

            if (
                rarity.name === "Exclusive"
            ) {

                item.classList.add(
                    "exclusive-border"
                );
            }

            const rarityHTML =
                rarity.name === "Exclusive"
                    ? `
                        <div class="index-rarity exclusive">
                            Exclusive
                        </div>
                    `
                    : `
                        <div
                            class="index-rarity"
                            style="color: ${rarity.color}"
                        >
                            ${rarity.name}
                        </div>
                    `;

            const nameHTML =
                rarity.name === "Exclusive"
                    ? `
                        <div class="index-name exclusive">
                            ${achievement.name}
                        </div>
                    `
                    : `
                        <div class="index-name">
                            ${achievement.name}
                        </div>
                    `;

            item.innerHTML = `

                <div class="index-number">
                    ${index + 1}
                </div>

                <div class="index-info">

                    ${nameHTML}

                    <div class="index-description">
                        ${achievement.description}
                    </div>

                    ${rarityHTML}

                </div>

                <div class="index-xp">
                    +${achievement.xp} XP
                </div>

                ${
                    unlocked
                        ? ""
                        : `
                            <div class="index-locked">
                                LOCKED
                            </div>
                        `
                }

            `;

            indexList.appendChild(item);
        }
    );
}

function refreshIndexData() {

    let savedAchievements = [];

    try {

        savedAchievements =
            JSON.parse(
                localStorage.getItem(
                    "unlockedAchievements"
                ) || "[]"
            );

    } catch {

        savedAchievements = [];
    }

    if (
        Array.isArray(
            savedAchievements
        )
    ) {

        unlockedAchievements =
            [
                ...new Set(
                    savedAchievements.filter(
                        id =>
                            typeof id === "string" &&
                            achievements.some(
                                achievement =>
                                    achievement.id === id
                            )
                    )
                )
            ];

    } else {

        unlockedAchievements = [];
    }

    localStorage.setItem(
        "unlockedAchievements",
        JSON.stringify(
            unlockedAchievements
        )
    );

    renderIndex();

    refreshIndex.classList.remove(
        "refreshing"
    );

    void refreshIndex.offsetWidth;

    refreshIndex.classList.add(
        "refreshing"
    );
}

function showAchievements(
    foundAchievements
) {

    achievementElement.innerHTML = "";

    const sortedAchievements =
        [...foundAchievements].sort(
            (a, b) =>
                a.xp - b.xp
        );

    let totalDelay = 0;

    sortedAchievements.forEach(
        (achievement, index) => {

            const isNew =
                !unlockedAchievements.includes(
                    achievement.id
                );

            if (index > 0) {

                totalDelay +=
                    (
                        600 +
                        (
                            (index - 1) *
                            300
                        )
                    ) /
                    animationSpeed;
            }

            setTimeout(
                () => {

                    const rarity =
                        getRarity(
                            achievement.xp
                        );

                    const notification =
                        document.createElement(
                            "div"
                        );

                    notification.className =
                        "achievement-notification";

                    if (isNew) {

                        notification.classList.add(
                            "new-achievement"
                        );
                    }

                    const titleClass =
                        rarity.name === "Exclusive"
                            ? "achievement-title exclusive"
                            : "achievement-title";

                    const rarityHTML =
                        rarity.name === "Exclusive"
                            ? `
                                <div class="achievement-rarity exclusive">
                                    Exclusive
                                </div>
                            `
                            : `
                                <div
                                    class="achievement-rarity"
                                    style="color: ${rarity.color}"
                                >
                                    ${rarity.name}
                                </div>
                            `;

                    notification.innerHTML = `

                        <div class="${titleClass}">
                            ${achievement.name}
                        </div>

                        ${rarityHTML}

                        <div class="achievement-xp">
                            +${Math.floor(
                                achievement.xp *
                                xpMultiplier
                            )} XP
                        </div>

                        ${
                            isNew
                                ? `
                                    <div class="achievement-new-label">
                                        NEW!
                                    </div>
                                `
                                : ""
                        }

                    `;

                    achievementElement.appendChild(
                        notification
                    );

                },

                totalDelay
            );
        }
    );

    return totalDelay;
}
