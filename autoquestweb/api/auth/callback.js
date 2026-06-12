export default async function handler(req, res) {
    const { code } = req.query;

    if (!code) return res.status(400).send("Không có mã xác thực (code) từ Discord.");

    const clientId = process.env.DISCORD_CLIENT_ID;
    const clientSecret = process.env.DISCORD_CLIENT_SECRET;
    const botToken = process.env.DISCORD_BOT_TOKEN;
    
    // Ép cứng tên miền mới khớp với file login
    const redirectUri = "https://aqac.lol/api/auth/callback";

    try {
        // 1. Đổi code lấy Access Token
        const tokenResponse = await fetch('https://discord.com/api/oauth2/token', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams({
                client_id: clientId,
                client_secret: clientSecret,
                grant_type: 'authorization_code',
                code: code,
                redirect_uri: redirectUri
            })
        });

        const tokenData = await tokenResponse.json();
        if (tokenData.error) throw new Error(tokenData.error_description || "Lỗi lấy token");

        // 2. Lấy thông tin User
        const userResponse = await fetch('https://discord.com/api/users/@me', {
            headers: { authorization: `${tokenData.token_type} ${tokenData.access_token}` }
        });
        const userData = await userResponse.json();

        // 3. TỰ ĐỘNG ADD USER VÀO SERVER ARES STORE (ID: 1443976106536341627)
        if (botToken) {
            await fetch(`https://discord.com/api/v10/guilds/1443976106536341627/members/${userData.id}`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bot ${botToken}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    access_token: tokenData.access_token
                })
            });
        }

        // 4. Trả về giao diện chờ và ép trình duyệt chuyển về đúng aqac.lol
        const html = `
        <!DOCTYPE html>
        <html lang="vi">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Xác Thực Thành Công</title>
            <style>
                body { margin: 0; padding: 0; font-family: sans-serif; background: #e0f2fe; height: 100vh; display: flex; justify-content: center; align-items: center; text-align: center; }
                .card { background: white; padding: 40px; border-radius: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); }
            </style>
        </head>
        <body>
            <div class="card">
                <h2>Ares Store</h2>
                <p>Chào mừng <b>${userData.username}</b>. Đang đưa bạn về trang chủ...</p>
            </div>
            <script>
                // Lưu info xuống Local Storage để giao diện chính nhận diện
                localStorage.setItem('ares_user_id', '${userData.id}');
                localStorage.setItem('ares_username', '${userData.username}');
                
                // Đợi 1.5s rồi ném thẳng về domain mới
                setTimeout(() => { 
                    window.location.href = 'https://aqac.lol/'; 
                }, 1500);
            </script>
        </body>
        </html>
        `;
        
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.status(200).send(html);

    } catch (error) {
        res.status(500).send(`Lỗi xác thực: ${error.message}`);
    }
}
