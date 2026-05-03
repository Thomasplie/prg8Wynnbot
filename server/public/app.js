// const submit = document.getElementById("submit")
//
// document.getElementById("chatForm").addEventListener("submit", async (event) => {
//     event.preventDefault();
//
//     const inputField = document.getElementById("prompt");
//     const prompt = inputField.value;
//     if (!prompt) return;
//
//     const messages = document.getElementById("messages");
//
//     // Create and append user message bubble
//     const userBubble = document.createElement('div');
//     userBubble.className = 'message user';
//     userBubble.textContent = prompt;
//     messages.appendChild(userBubble);
//     messages.scrollTop = messages.scrollHeight;
//
//     // Clear input
//     inputField.value = '';
//
//     // Create typing indicator bubble for AI
//     const typingBubble = document.createElement('div');
//     typingBubble.className = 'message ai';
//     const typingInner = document.createElement('div');
//     typingInner.className = 'typing';
//     typingInner.innerHTML = '<span class="dot"></span><span class="dot"></span><span class="dot"></span>';
//     typingBubble.appendChild(typingInner);
//     messages.appendChild(typingBubble);
//     messages.scrollTop = messages.scrollHeight;
//
//     try {
//         submit.disabled = true
//         const response = await fetch('/api/chat', {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({ prompt })
//         });
//
//         if (!response.ok) throw new Error(`Request failed: ${response.status} ${response.statusText}`);
//
//         const data = await response.json();
//         console.log(data.message)
//         console.log(data.tokens)
//         const aiText = data.message ?? '(no response)';
//
//         const aiBubble = document.createElement('div');
//         aiBubble.className = 'message ai';
//         aiBubble.innerHTML = String(aiText).replace(/\n/g, '<br>');
//
//         const tokens = document.createElement('div')
//         tokens.className = 'tokens'
//         tokens.innerHTML = String(`tokens: ${data.tokens}`)
//         aiBubble.appendChild(tokens)
//
//         messages.replaceChild(aiBubble, typingBubble);
//         messages.scrollTop = messages.scrollHeight;
//
//     } catch (error) {
//         console.error('Error:', error);
//         // Show error in the typing bubble
//         typingBubble.className = 'message ai';
//         typingBubble.textContent = 'Error: ' + (error.message || 'Unable to get response');
//         messages.scrollTop = messages.scrollHeight;
//     } finally {
//         submit.disabled = false
//     }
// });

const submit = document.getElementById("submit")

function createAiIcon() {
    const icon = document.createElement('div');
    icon.className = 'ai-icon';
    const img = document.createElement('img');
    img.src = 'https://static.wikia.nocookie.net/wynncraft_gamepedia_en/images/9/94/OrangeWybel.png/revision/latest?cb=20170706174524';
    img.alt = 'Wybel';
    icon.appendChild(img);
    return icon;
}

function createAiBubble(htmlContent) {
    const wrapper = document.createElement('div');
    wrapper.className = 'message-wrapper ai';
    wrapper.appendChild(createAiIcon());

    const bubble = document.createElement('div');
    bubble.className = 'message ai';
    bubble.innerHTML = htmlContent;

    wrapper.appendChild(bubble);
    return wrapper;
}

document.getElementById("chatForm").addEventListener("submit", async (event) => {
    event.preventDefault();

    const inputField = document.getElementById("prompt");
    const prompt = inputField.value;
    if (!prompt) return;

    const messages = document.getElementById("messages");

    // User bubble
    const userBubble = document.createElement('div');
    userBubble.className = 'message user';
    userBubble.textContent = prompt;
    messages.appendChild(userBubble);
    messages.scrollTop = messages.scrollHeight;

    inputField.value = '';

    // Typing indicator with icon
    const typingWrapper = document.createElement('div');
    typingWrapper.className = 'message-wrapper ai';
    typingWrapper.appendChild(createAiIcon());

    const typingBubble = document.createElement('div');
    typingBubble.className = 'message ai';
    const typingInner = document.createElement('div');
    typingInner.className = 'typing';
    typingInner.innerHTML = '<span class="dot"></span><span class="dot"></span><span class="dot"></span>';
    typingBubble.appendChild(typingInner);
    typingWrapper.appendChild(typingBubble);

    messages.appendChild(typingWrapper);
    messages.scrollTop = messages.scrollHeight;

    try {
        submit.disabled = true;
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt })
        });

        if (!response.ok) throw new Error(`Request failed: ${response.status} ${response.statusText}`);

        const data = await response.json();
        const aiText = data.message ?? '(no response)';

        // AI bubble with icon
        const aiWrapper = document.createElement('div');
        aiWrapper.className = 'message-wrapper ai';
        aiWrapper.appendChild(createAiIcon());

        const aiBubble = document.createElement('div');
        aiBubble.className = 'message ai';
        aiBubble.innerHTML = marked.parse(String(aiText));

        const tokens = document.createElement('div');
        tokens.className = 'tokens';
        tokens.textContent = `tokens: ${data.tokens}`;
        aiBubble.appendChild(tokens);

        aiWrapper.appendChild(aiBubble);
        messages.replaceChild(aiWrapper, typingWrapper);
        messages.scrollTop = messages.scrollHeight;

    } catch (error) {
        console.error('Error:', error);
        typingBubble.textContent = 'Error: ' + (error.message || 'Unable to get response');
        messages.scrollTop = messages.scrollHeight;
    } finally {
        submit.disabled = false;
    }
});

// Welcome message on page load
window.addEventListener('load', () => {
    const messages = document.getElementById("messages");
    const welcome = createAiBubble(
        "Greetings, young adventurer! I am the <strong>All Knowing Wybel</strong>, your guide to the world of Wynncraft.<br><br>" +
        "I can help you with:<br>" +
        "⚔️ Choosing your first class<br>" +
        "🗺️ Getting started in Wynncraft<br>" +
        "📖 Understanding game mechanics<br><br>" +
        "So tell me, brave soul — have you played Wynncraft before, or are you just beginning your adventure?"
    );
    messages.appendChild(welcome);
});