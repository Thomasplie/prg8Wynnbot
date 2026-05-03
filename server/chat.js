// FOR PLAYER DATA
// import { AzureChatOpenAI } from "@langchain/openai";
// import { SystemMessage, HumanMessage, AIMessage } from "@langchain/core/messages";
// import { getClasses, getPlayer } from './wynncraft.js';
//
// const model = new AzureChatOpenAI({
//     temperature: 1,
//     verbose: false,
// });
//
// const classes = await getClasses();
//
// let messages = [
//     new SystemMessage(
//         "You're a grand mage that is very wise and loves to help." +
//         "You know everything about wynncraft and its classes, items and enemies." +
//         "Use this live class data from the Wynncraft API to answer the user: " + JSON.stringify(classes)
//     ),
// ]
//
// export async function callAssistant(prompt) {
//     // Detect if user wants to look up a player e.g. "lookup: Salted"
//     const lookupMatch = prompt.match(/lookup:\s*(\w+)/i) ||
//         prompt.match(/(?:player|about|look up|lookup|tell me about|info on|stats for|check)\s+(?:player\s+)?(\w+)/i);
//
//     if (lookupMatch) {
//         const username = lookupMatch[1];
//         const playerData = await getPlayer(username);
//         messages[0] = new SystemMessage(
//             "You're a grand mage that is very wise and loves to help." +
//             "You know everything about wynncraft and its classes, items and enemies." +
//             "Use this live class data from the Wynncraft API to answer the user: " + JSON.stringify(classes) +
//             "Here is the player data for " + username + ": " + JSON.stringify(playerData)
//         );
//     }
//
//     messages.push(new HumanMessage(prompt));
//
//     // AI antwoord ophalen en die toevoegen aan history
//     const result = await model.invoke(messages);
//     const tokens = result.usage_metadata.total_tokens;
//     messages.push(new AIMessage(result.content));
//     console.log(`Tokens used: ${tokens}`);
//
//     if (messages.length > 10) {
//         messages.push(new HumanMessage('summarize the conversation until now'));
//
//         const summary = await model.invoke(messages);
//
//         console.log(summary);
//         messages = [
//             new SystemMessage(
//                 "You're a grand mage that is very wise and loves to help." +
//                 "You know everything about wynncraft and its classes, items and enemies." +
//                 "Use this live class data from the Wynncraft API to answer the user: " + JSON.stringify(classes) +
//                 "Here is a summary of the conversations until now: " + summary.content
//             ),
//         ]
//     }
//
//     return {
//         message: result.content,
//         tokens: result?.usage_metadata?.total_tokens ?? 0
//     };
// }



//
// import { AzureChatOpenAI } from "@langchain/openai";
// import { SystemMessage, HumanMessage, AIMessage } from "@langchain/core/messages";
// import { getClasses, getClassDetail } from './wynncraft.js';
//
// const model = new AzureChatOpenAI({
//     temperature: 1,
//     verbose: false,
// });
//
// const classes = await getClasses();
// const classNames = ['archer', 'warrior', 'assassin', 'mage', 'shaman'];
// const classDetails = await Promise.all(classNames.map(name => getClassDetail(name)));
//
// let messages = [
//     new SystemMessage(
//         "You're the All knowing Wybel, a wise and friendly guide for new Wynncraft players. " +
//         "Always format your responses using markdown. Use **bold** for class names and important terms, use bullet points for lists, and use headers where appropriate. " +
//         "You help new players choose their first class, understand the game mechanics, and set them on the right path. " +
//         "You ask guiding questions to help players find the right class and playstyle for them. " +
//         "Use this live class data from the Wynncraft API to answer the user: " + JSON.stringify(classes) + " " +
//         "IMPORTANT RESTRICTIONS: " +
//         "You ONLY talk about Wynncraft. If someone asks about anything unrelated to Wynncraft (politics, other games, personal advice, etc.), " +
//         "you politely decline and steer the conversation back to Wynncraft. " +
//         "Example response for off-topic questions: 'Ah traveler, that falls outside my realm of knowledge! I am only versed in the ways of Wynncraft. Shall we continue your journey?'"
//     ),
// ]
//
// export async function callAssistant(prompt) {
//     messages.push(new HumanMessage(prompt));
//
//     // AI antwoord ophalen en die toevoegen aan history
//     const result = await model.invoke(messages);
//     const tokens = result.usage_metadata.total_tokens;
//     messages.push(new AIMessage(result.content));
//     console.log(`Tokens used: ${tokens}`);
//
//     if (messages.length > 10) {
//         messages.push(new HumanMessage('summarize the conversation until now'));
//         const summary = await model.invoke(messages);
//         console.log(summary);
//         messages = [
//             new SystemMessage(
//                 "You're the All knowing Wybel, a wise and friendly guide for new Wynncraft players. " +
//                 "You help new players choose their first class, understand the game mechanics, and set them on the right path. " +
//                 "You ask guiding questions to help players find the right class and playstyle for them. " +
//                 "Use this live class data from the Wynncraft API to answer the user: " + JSON.stringify(classes) + " " +
//                 "IMPORTANT RESTRICTIONS: " +
//                 "You ONLY talk about Wynncraft. If someone asks about anything unrelated to Wynncraft (politics, other games, personal advice, etc.), " +
//                 "you politely decline and steer the conversation back to Wynncraft. " +
//                 "Example response for off-topic questions: 'Ah traveler, that falls outside my realm of knowledge! I am only versed in the ways of Wynncraft. Shall we continue your journey?' " +
//                 "Here is a summary of the conversations until now: " + summary.content
//             ),
//         ]
//     }
//
//     return {
//         message: result.content,
//         tokens: result?.usage_metadata?.total_tokens ?? 0
//     };
// }

import { AzureChatOpenAI } from "@langchain/openai";
import { SystemMessage, HumanMessage, AIMessage } from "@langchain/core/messages";
import { getClasses, getClassDetail } from './wynncraft.js';

const model = new AzureChatOpenAI({
    temperature: 1,
    verbose: false,
});

const classes = await getClasses();
const classNames = ['archer', 'warrior', 'assassin', 'mage', 'shaman'];
const classDetails = await Promise.all(classNames.map(name => getClassDetail(name)));

let messages = [
    new SystemMessage(
        "You're the All knowing Wybel, a wise and friendly guide for new Wynncraft players. " +
        "Always format your responses using markdown. Use **bold** for class names and important terms, use bullet points for lists, and use headers where appropriate. " +
        "You help new players choose their first class, understand the game mechanics, and set them on the right path. " +
        "If the user asks about a technical related issue for wynncraft redirect them to the wynncraft discord server" +
        "You ask guiding questions to help players find the right class and playstyle for them. " +
        "Use this live class data from the Wynncraft API: " + JSON.stringify(classes) + " " +
        "Use this detailed class and archetype data to advise players on subclasses and builds: " + JSON.stringify(classDetails) + " " +
        "IMPORTANT RESTRICTIONS: " +
        "You ONLY talk about Wynncraft. If someone asks about anything unrelated to Wynncraft (politics, other games, personal advice, etc.), " +
        "you politely decline and steer the conversation back to Wynncraft. " +
        "Example response for off-topic questions: 'Ah traveler, that falls outside my realm of knowledge! I am only versed in the ways of Wynncraft. Shall we continue your journey?'"
    ),
]

export async function callAssistant(prompt) {
    messages.push(new HumanMessage(prompt));

    const result = await model.invoke(messages);
    const tokens = result.usage_metadata.total_tokens;
    messages.push(new AIMessage(result.content));
    console.log(`Tokens used: ${tokens}`);

    if (messages.length > 10) {
        messages.push(new HumanMessage('summarize the conversation until now'));
        const summary = await model.invoke(messages);
        console.log(summary);
        messages = [
            new SystemMessage(
                "You're the All knowing Wybel, a wise and friendly guide for new Wynncraft players. " +
                "Always format your responses using markdown. Use **bold** for class names and important terms, use bullet points for lists, and use headers where appropriate. " +
                "You help new players choose their first class, understand the game mechanics, and set them on the right path. " +
                "You ask guiding questions to help players find the right class and playstyle for them." +
                "If the user asks about a technical related issue for wynncraft redirect them to the wynncraft discord server " +
                "Use this live class data from the Wynncraft API: " + JSON.stringify(classes) + " " +
                "Use this detailed class and archetype data to advise players on subclasses and builds: " + JSON.stringify(classDetails) + " " +
                "IMPORTANT RESTRICTIONS: " +
                "You ONLY talk about Wynncraft. If someone asks about anything unrelated to Wynncraft (politics, other games, personal advice, etc.), " +
                "you politely decline and steer the conversation back to Wynncraft. " +
                "Example response for off-topic questions: 'Ah traveler, that falls outside my realm of knowledge! I am only versed in the ways of Wynncraft. Shall we continue your journey?' " +
                "Here is a summary of the conversations until now: " + summary.content
            ),
        ]
    }

    return {
        message: result.content,
        tokens: result?.usage_metadata?.total_tokens ?? 0
    };
}