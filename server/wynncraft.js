function stripColorCodes(obj) {
    const str = JSON.stringify(obj);
    const cleaned = str.replace(/&[0-9a-fk-or]/gi, '');
    return JSON.parse(cleaned);
}

export async function getClasses() {
    const res = await fetch('https://api.wynncraft.com/v3/classes');
    const data = await res.json();
    return data;
}

export async function getClassDetail(className) {
    const res = await fetch(`https://api.wynncraft.com/v3/classes/${className}`);
    const data = await res.json();
    return stripColorCodes(data);
}

export async function searchItems(query) {
    const res = await fetch('https://api.wynncraft.com/v3/item/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: query })
    });
    const data = await res.json();
    return data;
}

// export async function getPlayer(username) {
//     const res = await fetch(`https://api.wynncraft.com/v3/player/${username}`);
//     const data = await res.json();
//     return data;
// }