const readline = require("readline");
const figlet = require("figlet");

const LOWERCASE_SIZE = 26;
const UPPERCASE_SIZE = 26;
const NUMBER_SIZE = 10;
const SYMBOL_SIZE = 33;

const WEAK_LIMIT = 35;
const MEDIUM_LIMIT = 50;
const STRONG_LIMIT = 70;

function capStrength(current, maxAllowed) {
    const levels = ["Weak", "Medium", "Strong", "Very Strong"];

    return levels.indexOf(current) > levels.indexOf(maxAllowed)
        ? maxAllowed
        : current;
}

const PENALTY = {
    "Common password": 40,
    "Repeated characters": 20,
    "Sequential numbers": 15,
    "Sequential letters": 15
};

const COMMON_PASSWORDS = [
    "password",
    "123456",
    "12345678",
    "qwerty",
    "admin",
    "letmein"
];

function calculateStrength(entropy) {

    if (entropy < WEAK_LIMIT) {
        return "Weak";
    }

    if (entropy < MEDIUM_LIMIT) {
        return "Medium";
    }

    if (entropy < STRONG_LIMIT) {
        return "Strong";
    }

    return "Very Strong";

}

function detectWeakPatterns(password) {

    const warnings = [];

    if (COMMON_PASSWORDS.includes(password.toLowerCase())) {
        warnings.push("Common password");
    }

    if (/^(.)\1+$/.test(password)) {
        warnings.push("Repeated characters");
    }

    if (
        password.includes("123456") ||
        password.includes("654321")
    ) {
        warnings.push("Sequential numbers");
    }

    if (
        password.toLowerCase().includes("abcdef") ||
        password.toLowerCase().includes("qwerty")
    ) {
        warnings.push("Sequential letters");
    }

    return warnings;

}

function estimateCrackTime(entropy) {
    const combinations = Math.pow(2, entropy);
    const guessesPerSecond = 10_000_000_000;
    const seconds = combinations / guessesPerSecond;

    if (seconds < 60) {
        return `${seconds.toFixed(2)} seconds`;
    }

    if (seconds < 3600) {
        return `${(seconds / 60).toFixed(2)} minutes`;
    }

    if (seconds < 86400) {
        return `${(seconds / 3600).toFixed(2)} hours`;
    }

    if (seconds < 31536000) {
        return `${(seconds / 86400).toFixed(2)} days`;
    }

    if (seconds > 1e12) {
    return "More than a billion years";
    }

    return `${(seconds / 31536000).toFixed(2)} years`;
}

function analyzePassword(password) {

    const length = password.length;

    const hasLowercase = /[a-z]/.test(password);
    const hasUppercase = /[A-Z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSymbol = /[^a-zA-Z0-9]/.test(password);

    let characterSet = 0;

    if (hasLowercase) characterSet += LOWERCASE_SIZE;
    if (hasUppercase) characterSet += UPPERCASE_SIZE;
    if (hasNumber) characterSet += NUMBER_SIZE;
    if (hasSymbol) characterSet += SYMBOL_SIZE;

    const entropy =
        characterSet === 0
            ? 0
            : length * Math.log2(characterSet);

    const warnings = detectWeakPatterns(password);

    let finalEntropy = entropy;

    warnings.forEach((warning) => {
        finalEntropy -= PENALTY[warning];
    });

    finalEntropy = Math.max(0, finalEntropy);

    let strength = calculateStrength(finalEntropy);

    if (warnings.includes("Common password")) {
        strength = capStrength(strength, "Medium");
    }

    if (warnings.includes("Repeated characters")) {
        strength = capStrength(strength, "Strong");
    }

    const crackTime = estimateCrackTime(finalEntropy);

    console.log("\n=== Analysis ===");
    console.log("Length           :", length);
    console.log("Lowercase        :", hasLowercase);
    console.log("Uppercase        :", hasUppercase);
    console.log("Numbers          :", hasNumber);
    console.log("Symbols          :", hasSymbol);
    console.log("Character Set    :", characterSet);
    console.log("Original Entropy :", entropy.toFixed(2), "bits");
    console.log("Final Entropy    :", finalEntropy.toFixed(2), "bits");
    console.log("Strength         :", strength);
    console.log("Strength         :", strength);
    console.log("Estimated Crack  :", crackTime);
    console.log("\nWarnings:");

    if (warnings.length === 0) {

        console.log("None");

    } else {

        warnings.forEach((warning) => {
            console.log("- " + warning);
        });

    }
}

async function main() {

    const chalk = (await import("chalk")).default;
    const boxen = (await import("boxen")).default;

    console.clear();

    console.log(
        chalk.red(
            figlet.textSync("PassGuard", {
                horizontalLayout: "default"
            })
        )
    );

    console.log(
        boxen(
            "Password Strength Checker\nVersion : 1.0.0\nAuthor  : github.com/najwanewaldoo",
            {
                padding: 1,
                borderStyle: "round",
                borderColor: "red"
            },
        )
    );

    askPassword();

}

main();

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function askPassword() {

    rl.question("Enter your password (type 'exit' to quit): ", (password) => {

        console.log("\nPassword : " + password);
        
        if (password.toLowerCase() === "exit") {

            console.log("\nGoodbye!");
            rl.close();
            return;

        }

        analyzePassword(password);

        console.log();

        askPassword();

    });

}

askPassword();


