// ================== DISCORD LOG SYSTEM ==================
const DISCORD_WEBHOOK ="https://discord.com/api/webhooks/1461834003014225933/akV3d2_Nhbz0UBQBSYzoWXAEtPO9G42roAP3Hl8ZlGwkHny7GVyq01X_L6-RxdIu-qAp";

// שליחת לוג לדיסקורד
function sendDiscordLog(title, description, color = 3447003) {
    fetch(DISCORD_WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            embeds: [{
                title: title,
                description: description + "\n\n" + getUserInfo(),
                color: color,
                timestamp: new Date().toISOString()
            }]
        })
    }).catch(() => {});
}

// ================== USER IDENTIFICATION ==================

// מזהה משתמש קבוע
function getUserID() {
    let id = localStorage.getItem("store_user_id");
    if (!id) {
        id = "USER-" + Math.random().toString(36).substr(2, 9).toUpperCase();
        localStorage.setItem("store_user_id", id);
    }
    return id;
}

// שם דיסקורד – נדרש פעם אחת בלבד
function getDiscordName() {
    let name = localStorage.getItem("discord_name");
    if (!name) {
        name = prompt(
            "👋 לפני ההמשך, הכנס את שם הדיסקורד שלך (כולל #)\nלדוגמה: Nougat#1234"
        );

        if (!name || name.length < 3) {
            name = "לא הוזן";
        }

        localStorage.setItem("discord_name", name);
    }
    return name;
}

// מידע מלא ללוג
function getUserInfo() {
    return `
👤 Discord: ${getDiscordName()}
🆔 מזהה משתמש: ${getUserID()}
🌍 דפדפן: ${navigator.userAgent}
🕒 זמן: ${new Date().toLocaleString()}
`;
}