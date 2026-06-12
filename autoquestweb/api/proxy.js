// File: api/proxy.js
import fetch from 'node-fetch';

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method Not Allowed' });
    }

    const { token, endpoint, method, payload } = req.body;

    if (!token || !endpoint) {
        return res.status(400).json({ error: 'Thiếu tham số token hoặc endpoint' });
    }

    // Khởi tạo super properties như Python bot
    const superProperties = {
        "os": "Windows", "browser": "Discord Client", "release_channel": "stable",
        "client_version": "1.0.9215", "os_version": "10.0.19045", "os_arch": "x64",
        "app_arch": "x64", "system_locale": "en-US", "has_client_mods": false,
        "browser_user_agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) discord/1.0.9215 Chrome/138.0.7204.251 Electron/37.6.0 Safari/537.36",
        "client_app_state": "focused"
    };
    const b64SuperProps = Buffer.from(JSON.stringify(superProperties)).toString('base64');

    const headers = {
        "Authorization": token,
        "User-Agent": superProperties.browser_user_agent,
        "x-super-properties": b64SuperProps,
        "Content-Type": "application/json"
    };

    try {
        const fetchOptions = {
            method: method || 'GET',
            headers: headers
        };
        
        if (payload && (method === 'POST' || method === 'PUT')) {
            fetchOptions.body = JSON.stringify(payload);
        }

        const discordRes = await fetch(`https://discord.com/api/v10${endpoint}`, fetchOptions);
        
        if (discordRes.status === 401) {
            return res.status(401).json({ message: "401: Unauthorized" });
        }

        const data = await discordRes.json().catch(() => ({}));
        return res.status(200).json(data);
        
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
