import { ref } from "vue";

export function useTypingText() {

    const wordBank = [
        "key", "tap", "row", "hand", "home", "data", "web", "code", "link", "byte",
        "bit", "user", "flow", "task", "input", "click", "icon", "font", "text", "menu",
        "site", "page", "tech", "file", "tool", "base", "host", "view", "mode", "shift",
        "keyboard", "tactile", "switches", "mechanical", "membrane", "layout", "qwerty", "dvorak", "posture", "rhythm",
        "strokes", "fingers", "thumb", "spacebar", "monitor", "desktop", "laptop", "wireless", "optical", "sensor",
        "hardware", "peripheral", "cable", "console", "terminal", "command", "script", "syntax", "bracket", "cursor",
        "velocity", "momentum", "progress", "mastery", "habit", "expert", "novice", "steady", "rapid", "nimble",
        "efficient", "constant", "growth", "result", "score", "record", "challenge", "level", "stage", "target",
        "sprint", "endurance", "reflex", "muscle", "memory", "feedback", "intense", "sharp", "internet", "cloud",
        "virtual", "server", "packet", "signal", "encrypt", "decrypt", "access", "portal", "engine", "platform"
    ];

    const texts = [
        "learning programming every day improves logical thinking problem solving creativity confidence and helps developers build useful applications explore new ideas understand systems and prepare for future technology careers",

        "practicing typing every day increases speed accuracy focus discipline helps you work efficiently reduce mistakes manage time better complete tasks faster and become more productive in coding and learning",

        "programming is the art of solving real problems using logic patience creativity and continuous learning turning ideas into functional software digital tools and helpful systems for people",

        "never give up learning new technologies because consistent practice curiosity and persistence help developers adapt to changes improve skills build confidence stay motivated and succeed in competitive industries",

        "debugging testing and improving code teaches responsibility attention to detail problem analysis critical thinking and strengthens your mindset to become a confident professional software developer"
    ];

    const currentText = ref("");

    function generateWordList(count) {
        let result = [];

        for (let i = 0; i < count; i++) {
            const index = Math.floor(Math.random() * wordBank.length);
            result.push(wordBank[index]);
        }

        return result;
    }

    function getRandomText(mode = "times", value = 60) {
        if (mode === "words") {
            currentText.value = generateWordList(value);
            return;
        }
        const index = Math.floor(Math.random() * texts.length);
        currentText.value = texts[index];
    }

    getRandomText();

    return {
        currentText,
        getRandomText,
        generateWordList
    };
}
