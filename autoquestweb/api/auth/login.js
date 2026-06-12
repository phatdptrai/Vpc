export default function handler(req, res) {
    const clientId = process.env.DISCORD_CLIENT_ID;
    
    // Ép cứng tên miền mới để chống trượt link
    const redirectUri = "https://aqac.lol/api/auth/callback";

    if (!clientId) {
        return res.status(500).send("Thiếu cấu hình DISCORD_CLIENT_ID trên Vercel.");
    }

    // Yêu cầu quyền identify (đọc profile) và guilds.join (để tự động cho vào server)
    const scope = encodeURIComponent('identify guilds.join');
    const url = `https://discord.com/api/oauth2/authorize?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=code&scope=${scope}`;
    
    res.redirect(url);
}
