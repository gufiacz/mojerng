
const DAILY_QUESTS = [
    { id: "rolls1", name: "ROLLS I", type: "rolls", target: 1000, rewards: { tokens: 15 } },
    { id: "rolls2", name: "ROLLS II", type: "rolls", target: 2000, rewards: { levels: 250 } },
    { id: "rolls3", name: "ROLLS III", type: "rolls", target: 3000, rewards: { tokens: 65 } },

    { id: "common1", name: "COMMON I", type: "normal", target: 300, rewards: { levels: 100 } },
    { id: "common2", name: "COMMON II", type: "normal", target: 400, rewards: { tokens: 25 } },
    { id: "common3", name: "COMMON III", type: "normal", target: 500, rewards: { tokens: 75 } },

    { id: "rare1", name: "RARE I", type: "rare", target: 1000, rewards: { tokens: 25 } },
    { id: "rare2", name: "RARE II", type: "rare", target: 1500, rewards: { levels: 200 } },
    { id: "rare3", name: "RARE III", type: "rare", target: 2000, rewards: { tokens: 75 } },

    { id: "ultra1", name: "ULTRA RARE I", type: "ultra", target: 250, rewards: { levels: 100 } },
    { id: "ultra2", name: "ULTRA RARE II", type: "ultra", target: 400, rewards: { tokens: 25 } },
    { id: "ultra3", name: "ULTRA RARE III", type: "ultra", target: 600, rewards: { tokens: 75 } },

    { id: "levels1", name: "LEVELS I", type: "levels", target: 1000, rewards: { tokens: 30 } },
    { id: "levels2", name: "LEVELS II", type: "levels", target: 2500, rewards: { tokens: 60 } },
    { id: "levels3", name: "LEVELS III", type: "levels", target: 5000, rewards: { tokens: 100 } },

    { id: "ultra4", name: "ULTRA RARES IIII", type: "ultra", target: 1250,
        rewards: { levels: 500, tokens: 150, coins: 1000000 } },

    { id: "rare4", name: "RARES IIII", type: "rare", target: 4000,
        rewards: { levels: 400, tokens: 150, coins: 1000000 } },

    { id: "common4", name: "COMMONS IIII", type: "normal", target: 1000,
        rewards: { levels: 1000, tokens: 250, coins: 2000000 } },

    { id: "rolls4", name: "ROLLS IIII", type: "rolls", target: 10000,
        rewards: { tokens: 250, levels: 1000, coins: 250000 } },

    { id: "levels4", name: "LEVELS IIII", type: "levels", target: 10000,
        rewards: { tokens: 250, coins: 5000000 } }
];

const DAILY_QUEST_COUNT = 10;

let dailyData = null;

function getTodayDate() {
    const now = new Date();

    return [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0")
    ].join("-");
}

function shuffleQuests(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

function saveDailyQuests() {
    localStorage.setItem("dailyQuestData", JSON.stringify(dailyData));

    if (window.GufiaczAccount?.scheduleSave) {
        window.GufiaczAccount.scheduleSave();
    }
}

function getQuestDefinition(id) {
    return DAILY_QUESTS.find(quest => quest.id === id);
}

function initializeDailyQuests() {
    const today = getTodayDate();

    try {
        dailyData = JSON.parse(
            localStorage.getItem("dailyQuestData") || "null"
        );
    } catch {
        dailyData = null;
    }

    if (
        !dailyData ||
        dailyData.date !== today ||
        !Array.isArray(dailyData.quests)
    ) {
        dailyData = {
            date: today,
            quests: shuffleQuests(DAILY_QUESTS)
                .slice(0, DAILY_QUEST_COUNT)
                .map(quest => ({
                    id: quest.id,
                    progress: 0,
                    done: false
                }))
        };

        saveDailyQuests();
    }

    renderDailyQuests();
}

function getRewardText(rewards) {
    const parts = [];

    if (rewards.tokens) parts.push(`${rewards.tokens} LARP TOKENS`);
    if (rewards.levels) parts.push(`${rewards.levels} LEVELS`);
    if (rewards.coins) parts.push(`${rewards.coins.toLocaleString("en-US")} COINS`);

    return parts.join(" + ");
}

function renderDailyQuests() {
    const container = document.getElementById("dailyQuestList");

    if (!container || !dailyData) return;

    container.innerHTML = "";

    dailyData.quests.forEach(entry => {
        const quest = getQuestDefinition(entry.id);
        if (!quest) return;

        const card = document.createElement("div");
        card.className = "daily-quest-card";

        if (entry.done) card.classList.add("completed");

        const progress = Math.min(entry.progress, quest.target);
        const percentage = Math.min((progress / quest.target) * 100, 100);

        card.innerHTML = `
            <div class="daily-quest-top">
                <strong>${quest.name}</strong>
                <span>${entry.done ? "DONE" : "DAILY QUEST"}</span>
            </div>

            <div class="daily-quest-progress">
                ${progress.toLocaleString()} / ${quest.target.toLocaleString()}
            </div>

            <div class="daily-quest-bar">
                <div style="width: ${percentage}%"></div>
            </div>

            <div class="daily-quest-reward">
                ${getRewardText(quest.rewards)}
            </div>
        `;

        container.appendChild(card);
    });
}

function updateDailyQuests(type, amount = 1) {
    if (!dailyData || amount <= 0) return;

    dailyData.quests.forEach(entry => {
        if (entry.done) return;

        const quest = getQuestDefinition(entry.id);

        if (!quest || quest.type !== type) return;

        entry.progress = Math.min(
            entry.progress + amount,
            quest.target
        );

        if (entry.progress >= quest.target) {
            entry.done = true;
            giveDailyReward(quest.rewards);
        }
    });

    saveDailyQuests();
    renderDailyQuests();
}

function giveDailyReward(rewards) {
    if (rewards.tokens) addLarpTokens(rewards.tokens);
    if (rewards.coins) addCoins(rewards.coins);
    if (rewards.levels) addLevels(rewards.levels);
}

function addLevels(amount) {
    if (!Number.isFinite(amount) || amount <= 0) return;

    level += Math.floor(amount);

    saveProgress();
    updateXP();
}

// DAILY QUEST PANEL

function openDailyQuests() {
    const panel = document.getElementById("dailyQuestPanel");

    if (!panel) return;

    panel.classList.remove("daily-quest-hidden");
    panel.classList.add("daily-quest-open");

    renderDailyQuests();
}

function closeDailyQuestsPanel() {
    const panel = document.getElementById("dailyQuestPanel");

    if (!panel) return;

    panel.classList.remove("daily-quest-open");
    panel.classList.add("daily-quest-hidden");
}

function setupDailyQuestButtons() {
    const openButton = document.getElementById("dailyQuestButton");
    const closeButton = document.getElementById("closeDailyQuests");

    if (openButton) {
        openButton.addEventListener("click", openDailyQuests);
    }

    if (closeButton) {
        closeButton.addEventListener("click", closeDailyQuestsPanel);
    }
}

// Initialize safely after HTML is ready
initializeDailyQuests();
setupDailyQuestButtons();