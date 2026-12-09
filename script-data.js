const button = document.getElementById("rollButton");

const digit1 = document.getElementById("digit1");
const digit2 = document.getElementById("digit2");
const digit3 = document.getElementById("digit3");

const digits = [digit1, digit2, digit3];

const levelElement = document.getElementById("level");
const xpElement = document.getElementById("xp");
const xpFill = document.getElementById("xpFill");

const achievementElement = document.getElementById("achievement");
const rollRarity = document.getElementById("rollRarity");

const indexButton = document.getElementById("indexButton");
const refreshIndex = document.getElementById("refreshIndex");
const closeIndex = document.getElementById("closeIndex");
const indexOverlay = document.getElementById("indexOverlay");
const indexList = document.getElementById("indexList");
const indexStats = document.getElementById("indexStats");
const achievementSearch = document.getElementById("achievementSearch");

const xpMultiplierValue =
    document.getElementById("xpMultiplierValue");

const speedValueElement =
    document.getElementById("speedValue");

const statXP =
    document.getElementById("statXP");

const statSpeed =
    document.getElementById("statSpeed");

const xpUpgradeCost =
    document.getElementById("xpUpgradeCost");

const speedUpgradeCost =
    document.getElementById("speedUpgradeCost");

const xpUpgradeButton =
    document.getElementById("xpUpgradeButton");

const speedUpgradeButton =
    document.getElementById("speedUpgradeButton");

const coinsButton =
    document.getElementById("coinsButton");

const tokenButton =
    document.getElementById("tokenButton");

const coinsValue =
    document.getElementById("coinsValue");

const tokenValue =
    document.getElementById("tokenValue");

const currencyGain =
    document.getElementById("currencyGain");

const coinsMultiplierValue =
    document.getElementById("coinsMultiplierValue");

const statCoins =
    document.getElementById("statCoins");

let xp = Number(localStorage.getItem("xp") || "0");
let level = Number(localStorage.getItem("level") || "1");

let xpMultiplier =
    Number(localStorage.getItem("xpMultiplier") || "1");

let animationSpeed =
    Number(localStorage.getItem("animationSpeed") || "1");

let coinsMultiplier =
    Number(localStorage.getItem("coinsMultiplier") || "1");

let normalStreak =
    Number(localStorage.getItem("normalStreak") || "0");

let coins =
    Number(localStorage.getItem("coins") || "0");

let larpTokens =
    Number(localStorage.getItem("larpTokens") || "0");

let activeCurrency =
    localStorage.getItem("activeCurrency") || "coins";

if (!Number.isFinite(xp) || xp < 0) xp = 0;
if (!Number.isFinite(level) || level < 1) level = 1;

if (!Number.isFinite(xpMultiplier) || xpMultiplier < 1) {
    xpMultiplier = 1;
}

if (!Number.isFinite(animationSpeed) || animationSpeed < 1) {
    animationSpeed = 1;
}

if (!Number.isFinite(coinsMultiplier) || coinsMultiplier < 1) {
    coinsMultiplier = 1;
}

if (!Number.isFinite(normalStreak) || normalStreak < 0) {
    normalStreak = 0;
}

if (!Number.isFinite(coins) || coins < 0) {
    coins = 0;
}

if (!Number.isFinite(larpTokens) || larpTokens < 0) {
    larpTokens = 0;
}

normalStreak = Math.floor(normalStreak);
larpTokens = Math.floor(larpTokens);

let unlockedAchievements;

try {
    unlockedAchievements = JSON.parse(
        localStorage.getItem("unlockedAchievements") || "[]"
    );
} catch {
    unlockedAchievements = [];
}

if (!Array.isArray(unlockedAchievements)) {
    unlockedAchievements = [];
}

const achievements = [

    {
        id: "zeroEnd",
        name: "Zero End",
        xp: 64,
        description: "Roll a number that ends in 0."
    },

    {
        id: "lowBall",
        name: "Low Ball",
        xp: 73,
        description: "Every digit has to be below 5."
    },

    {
        id: "highFive",
        name: "High Five",
        xp: 81,
        description: "Two adjacent digits have to be exactly 5 apart."
    },

    {
        id: "grandpa",
        name: "Grandpa",
        xp: 96,
        description: "Roll a number between 70 and 99."
    },

    {
        id: "threeQuarters",
        name: "Three Quarters",
        xp: 108,
        description: "Roll a number ending in 75."
    },

    {
        id: "quarter",
        name: "Quarter",
        xp: 126,
        description: "Roll a number ending in 25."
    },

    {
        id: "consecutive",
        name: "Consecutive",
        xp: 143,
        description: "Roll two digits in consecutive order."
    },

    {
        id: "luckySum",
        name: "Lucky Sum",
        xp: 157,
        description: "Two adjacent digits must add up to exactly 9."
    },

    {
        id: "halfwayThere",
        name: "Halfway There",
        xp: 166,
        description: "Roll a number ending in 50."
    },

    {
        id: "teenager",
        name: "Teenager",
        xp: 179,
        description: "Roll a number between 11 and 18."
    },

    {
        id: "mirror",
        name: "Mirror",
        xp: 184,
        description: "Roll a number containing 14 or 41."
    },

    {
        id: "highFiveSum",
        name: "High Five Sum",
        xp: 197,
        description: "Two adjacent digits must add up to exactly 5."
    },

    {
        id: "facebookFan",
        name: "Facebook Fan",
        xp: 76,
        description: "Roll a number between 39 and 69."
    },

    {
        id: "ultraLowBall",
        name: "Ultra Low Ball",
        xp: 224,
        description: "The sum of all digits has to be below 5."
    },

    {
        id: "doubleDown",
        name: "Double Down",
        xp: 239,
        description: "One adjacent digit has to be exactly twice the other."
    },

    {
        id: "mirrorEight",
        name: "Mirror Eight",
        xp: 247,
        description: "Roll a number containing 88, 84, or 48."
    },

    {
        id: "ultraHighBall",
        name: "Ultra High Ball",
        xp: 253,
        description: "The sum of all digits has to be above 20."
    },

    {
        id: "perfectSum",
        name: "Perfect Sum",
        xp: 268,
        description: "Two adjacent digits must add up to exactly 10."
    },

    {
        id: "fortyTwo",
        name: "42",
        xp: 281,
        description: "Roll a number containing 42."
    },

    {
        id: "thePrime",
        name: "The Prime",
        xp: 303,
        description: "Roll a number containing 37."
    },

    {
        id: "doubleDigits",
        name: "Double Digits",
        xp: 317,
        description: "Roll any two-digit number."
    },

    {
        id: "maximumGap",
        name: "Maximum Gap",
        xp: 329,
        description: "Two adjacent digits have to be 9 apart."
    },

    {
        id: "perfectTen",
        name: "Perfect Ten",
        xp: 344,
        description: "Roll a number containing 10."
    },

    {
        id: "unluckyThirteen",
        name: "Unlucky 13",
        xp: 358,
        description: "Roll a number containing 13."
    },

    {
        id: "perfectFifteen",
        name: "Perfect Fifteen",
        xp: 371,
        description: "Two adjacent digits must add up to exactly 15."
    },

    {
        id: "doubleTrouble",
        name: "Double Trouble",
        xp: 389,
        description: "Roll a number with two matching adjacent digits."
    },

    {
        id: "sixtyOne",
        name: "61",
        xp: 407,
        description: "Roll a number containing 61."
    },

    {
        id: "nice",
        name: "Nice",
        xp: 421,
        description: "Roll a number containing 69."
    },

    {
        id: "firstLast",
        name: "First & Last",
        xp: 438,
        description: "The first and last digit have to be the same."
    },

    {
        id: "fiftyFive",
        name: "55",
        xp: 456,
        description: "Roll a number containing 55."
    },

    {
        id: "tripleTrouble",
        name: "Triple Trouble",
        xp: 523,
        description: "Roll a three-digit number with three matching digits."
    },

    {
        id: "boomer",
        name: "Boomer",
        xp: 501,
        description: "Roll exactly 40."
    },

    {
        id: "doubleZero",
        name: "Double Zero",
        xp: 523,
        description: "Roll a number containing two adjacent zeros."
    },

    {
        id: "child",
        name: "Child",
        xp: 547,
        description: "Roll exactly 3, 4, 5 or 6."
    },

    {
        id: "baby",
        name: "Baby",
        xp: 569,
        description: "Roll exactly 1 or 2."
    },

    {
        id: "toddler",
        name: "Toddler",
        xp: 583,
        description: "Roll exactly 7, 8, 9 or 10."
    },

    {
        id: "earlyMaximum",
        name: "Early Maximum",
        xp: 601,
        description: "Roll exactly 99."
    },

    {
        id: "singleDigit",
        name: "Single Digit",
        xp: 624,
        description: "Roll exactly a single-digit number."
    },

    {
        id: "sixtySeven",
        name: "67",
        xp: 648,
        description: "Roll a number containing 67."
    },

    {
        id: "stepByStep",
        name: "Step By Step",
        xp: 671,
        description: "Roll a three-digit number with three consecutive digits."
    },

    {
        id: "blackHole",
        name: "Black Hole",
        xp: 697,
        description: "The middle digit has to be 0."
    },

    {
        id: "doubleEight",
        name: "Double Eight",
        xp: 718,
        description: "Roll exactly 88."
    },

    {
        id: "soClose",
        name: "So Close (-99)",
        xp: 743,
        description: "Roll a number ending in 99, including exactly 99."
    },

    {
        id: "luckyDouble",
        name: "Lucky Double",
        xp: 758,
        description: "Roll exactly 77."
    },

    {
        id: "wrapik",
        name: "Wrapik",
        xp: 786,
        description: "Roll exactly 339."
    },

    {
        id: "firstCentury",
        name: "First Century",
        xp: 813,
        description: "Roll exactly 100."
    },

    {
        id: "error404",
        name: "Error 404",
        xp: 842,
        description: "Roll exactly 404."
    },

    {
        id: "century",
        name: "Century",
        xp: 871,
        description: "Roll a number like 300, 600 or 700."
    },

    {
        id: "calendar",
        name: "Calendar",
        xp: 913,
        description: "Roll exactly 365 or 366."
    },

    {
        id: "applePi",
        name: "Apple Pi",
        xp: 957,
        description: "Roll a three-digit number containing 1, 4 and 3, but not 314."
    },

    {
        id: "larpcio",
        name: "34 (LARPCIO)",
        xp: 1027,
        description: "Roll exactly 34."
    },

    {
        id: "maximum",
        name: "Maximum",
        xp: 1089,
        description: "Roll exactly 999."
    },

    {
        id: "pi",
        name: "Pi",
        xp: 1173,
        description: "Roll exactly 314."
    },

    {
        id: "casino",
        name: "Casino",
        xp: 1462,
        description: "Roll exactly 777."
    },

    {
        id: "backOnTrack",
        name: "Back On Track",
        xp: 84,
        description: "Roll at least 3 Normal numbers in a row, then roll a Rare or Ultra Rare number."
    }

];
