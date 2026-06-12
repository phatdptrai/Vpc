import crypto from 'crypto';
import { HttpsProxyAgent } from 'https-proxy-agent';

// ==========================================
// CẤU HÌNH PROXY THEO QUỐC GIA ĐỂ DUPE QUEST
// ==========================================
const PROXY_LIST = {
    "US": [], "GB": [], "DE": [], "JP": [], 
    "VN": ["http://v3-2208-188365:TOJRJ@14.224.219.62:47208"]
};

function getProxy(region) {
    if (region && region !== "RANDOM" && PROXY_LIST[region]) {
        const pool = PROXY_LIST[region];
        if (pool.length === 0) return null;
        return pool[Math.floor(Math.random() * pool.length)];
    }

    const pool = Object.values(PROXY_LIST).flat();
    if (pool.length === 0) return null;
    return pool[Math.floor(Math.random() * pool.length)];
}

const USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) discord/1.0.9175 Chrome/128.0.6613.186 Electron/32.2.7 Safari/537.36';

function getSuperProperties() {
    const props = {
        "os": "Windows", "browser": "Discord Client", "release_channel": "stable",
        "client_version": "1.0.9175", "os_version": "10.0.26100", "os_arch": "x64",
        "app_arch": "x64", "system_locale": "en-US", "has_client_mods": false,
        "client_launch_id": crypto.randomUUID(),
        "browser_user_agent": USER_AGENT,
        "browser_version": "32.2.7", "os_sdk_version": "26100",
        "client_build_number": 504649, "native_build_number": 59498,
        "client_event_source": null, "launch_signature": crypto.randomUUID(),
        "client_heartbeat_session_id": crypto.randomUUID(), "client_app_state": "focused"
    };
    return Buffer.from(JSON.stringify(props)).toString('base64');
}

export default async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });

    const { token, action, questId, target, currentProgress, taskType, region, appId, targetRegion } = req.body;
    if (!token) return res.status(400).json({ error: 'Thiếu Token.' });

    const reqHeaders = {
        "Authorization": token,
        "User-Agent": USER_AGENT,
        "Accept": "*/*",
        "X-Discord-Locale": "en-US",
        "X-Discord-Timezone": "Asia/Ho_Chi_Minh",
        "origin": "https://discord.com",
        "Referer": "https://discord.com/channels/@me",
        "pragma": "no-cache",
        "priority": "u=1, i",
        "x-super-properties": getSuperProperties()
    };

    const proxyUrl = getProxy(region || "RANDOM");

    const discordRequest = async (endpoint, method = 'GET', body = null, explicitProxy = undefined) => {
        const fetchOptions = { method, headers: { ...reqHeaders } };
        const activeProxy = explicitProxy !== undefined ? explicitProxy : proxyUrl;
        if (activeProxy) fetchOptions.agent = new HttpsProxyAgent(activeProxy);

        if (body && (method === 'POST' || method === 'PUT' || method === 'PATCH' || method === 'DELETE')) {
            fetchOptions.headers["Content-Type"] = "application/json";
            fetchOptions.body = JSON.stringify(body);
        }

        const response = await fetch(`https://discord.com/api/v10${endpoint}`, fetchOptions);

        if (response.status === 429) {
            const errData = await response.json().catch(() => ({}));
            throw new Error(`429|${errData.retry_after || 10}`);
        }
        if (response.status >= 500) throw new Error(`IGNORE_500`);
        if (!response.ok) {
            if (response.status === 401) throw new Error("401");
            const text = await response.text().catch(() => "Unknown error");
            throw new Error(`Discord API ${response.status}: ${text}`);
        }
        const text = await response.text();
        return text ? JSON.parse(text) : {};
    };

    try {
        if (action === 'GET_QUESTS') {
            const me = await discordRequest('/users/@me');
            let questsList = [];
            let seenIds = new Set();

            const addQuests = (data, regionTag) => {
                const list = Array.isArray(data) ? data : (data.quests || []);
                list.forEach(q => {
                    if (!seenIds.has(q.id)) {
                        seenIds.add(q.id);
                        q.region = regionTag;
                        questsList.push(q);
                    }
                });
            };

            const targetRegions = targetRegion ? [targetRegion] : Object.keys(PROXY_LIST);
            if (!targetRegion && !targetRegions.includes("US")) targetRegions.push("US");

            for (const reg of targetRegions) {
                const proxies = PROXY_LIST[reg];
                let usedProxy = null;
                if (proxies && proxies.length > 0) {
                    usedProxy = proxies[Math.floor(Math.random() * proxies.length)];
                } else if (reg !== "US" && reg !== "RANDOM") {
                    continue; // Skip if no proxy
                }
                
                try {
                    const localData = await discordRequest('/quests/@me', 'GET', null, usedProxy);
                    addQuests(localData, reg);
                } catch (e) {}
            }

            return res.status(200).json({ user: me, quests: questsList });
        }

        if (action === 'ENROLL') {
            let t_raw = null; let t_sealed = null; let is_targeted = false; let is_enrolled = false;
            try {
                const questsData = await discordRequest('/quests/@me');
                const questsList = Array.isArray(questsData) ? questsData : (questsData.quests || []);
                const currentQuest = questsList.find(q => q.id === questId);
                if (currentQuest) {
                    t_raw = currentQuest.traffic_metadata_raw || null;
                    t_sealed = currentQuest.traffic_metadata_sealed || null;
                    is_targeted = currentQuest.targeted === true || currentQuest.is_targeted === true || false;
                    if (currentQuest.user_status && currentQuest.user_status.enrolled_at) {
                        is_enrolled = true;
                    }
                }
            } catch (e) { }

            if (is_enrolled) {
                return res.status(200).json({ success: true, data: { message: "Already enrolled" } });
            }

            const payload = {
                location: 11, is_targeted: is_targeted, metadata_raw: null, metadata_sealed: null,
                traffic_metadata_raw: t_raw, traffic_metadata_sealed: t_sealed
            };
            
            let enrollData;
            try {
                enrollData = await discordRequest(`/quests/${questId}/enroll`, 'POST', payload);
            } catch (err) {
                const errMsg = err.message || "";
                if (errMsg.includes("404") || errMsg.includes("403") || errMsg.includes("260000")) {
                    const fallbackProxy = getProxy("RANDOM");
                    try {
                        enrollData = await discordRequest(`/quests/${questId}/enroll`, 'POST', payload, fallbackProxy);
                    } catch (err2) {
                        throw err2;
                    }
                } else {
                    throw err;
                }
            }
            return res.status(200).json({ success: true, data: enrollData });
        }

        if (action === 'TICK') {
            let resultData;
            const validAppId = (!appId || appId === 'undefined' || appId === 'null') ? null : String(appId);

            if (taskType === 'WATCH_VIDEO' || taskType === 'WATCH_VIDEO_ON_MOBILE') {
                const nextProgress = Math.min(target, currentProgress + 15 + Math.random());
                resultData = await discordRequest(`/quests/${questId}/video-progress`, 'POST', { timestamp: nextProgress });
            }
            else if (taskType === 'PLAY_ON_DESKTOP' || taskType === 'PLAY_ON_XBOX' || taskType === 'PLAY_ON_PLAYSTATION') {
                const isTerminal = currentProgress >= target;
                resultData = await discordRequest(`/quests/${questId}/heartbeat`, 'POST', { application_id: validAppId, terminal: isTerminal });
            }
            else if (taskType === 'STREAM_ON_DESKTOP' || taskType === 'PLAY_ACTIVITY') {
                const isTerminal = currentProgress >= target;
                const pid = Math.floor(Math.random() * (29000 - 1000 + 1)) + 1000;
                const streamKey = taskType === "PLAY_ACTIVITY" ? "call:1:1" : `call:0:${pid}`;
                resultData = await discordRequest(`/quests/${questId}/heartbeat`, 'POST', { stream_key: streamKey, terminal: isTerminal });
            }
            else if (taskType === 'ACHIEVEMENT_IN_ACTIVITY') {
                if (!validAppId) throw new Error("Thiếu Application ID");

                const authPayload = {
                    permissions: "0", authorize: true, integration_type: 1,
                    location_context: { guild_id: "10000", channel_id: "10000", channel_type: 10000 }
                };
                const authUrl = `/oauth2/authorize?client_id=${validAppId}&response_type=code&scope=identify%20applications.commands%20applications.entitlements`;
                const authRes = await discordRequest(authUrl, 'POST', authPayload);

                let authCode = null;
                if (authRes && authRes.location) {
                    const urlObj = new URL(authRes.location, "https://discord.com");
                    authCode = urlObj.searchParams.get('code');
                }
                if (!authCode) throw new Error("Không thể lấy Auth Code Oauth2.");

                let apiUrl = `https://${validAppId}.discord-activities.com`;
                const dsHeaders = {
                    "User-Agent": USER_AGENT,
                    "Content-Type": "application/json",
                    "Origin": apiUrl,
                    "Referer": `${apiUrl}/`
                };
                
                const fetchOpts = { method: 'POST', headers: dsHeaders, body: JSON.stringify({ code: authCode }) };
                const proxyUrl = getProxy("RANDOM");
                if (proxyUrl) fetchOpts.agent = new HttpsProxyAgent(proxyUrl);

                let dsAuthRes = await fetch(`${apiUrl}/.proxy/acf/authorize`, fetchOpts).then(r => r.json()).catch(() => ({}));

                if (!dsAuthRes.token) {
                    apiUrl = `https://${validAppId}.discordsays.com`;
                    dsHeaders["Origin"] = apiUrl;
                    dsHeaders["Referer"] = `${apiUrl}/`;
                    fetchOpts.headers = dsHeaders;
                    dsAuthRes = await fetch(`${apiUrl}/.proxy/acf/authorize`, fetchOpts).then(r => r.json()).catch(() => ({}));
                }

                if (!dsAuthRes.token) throw new Error("Lỗi API Discord Activities.");

                // Bước 3: Đẩy thẳng tiến trình (Target)
                const progOpts = {
                    method: 'POST', headers: { ...dsHeaders, "x-auth-token": dsAuthRes.token },
                    body: JSON.stringify({ progress: target })
                };
                if (proxyUrl) progOpts.agent = new HttpsProxyAgent(proxyUrl);

                const dsProgRes = await fetch(`${apiUrl}/.proxy/acf/quest/progress`, progOpts);

                if (!dsProgRes.ok) throw new Error("Gửi tiến trình thất bại.");

                // Đã bỏ bước hủy token lập tức (để tránh Discord xử lý bất đồng bộ bị xịt)

                // Trả về dữ liệu ảo cho FE tưởng là đã làm xong
                resultData = { progress: { [taskType]: { value: target } }, completed_at: new Date().toISOString() };
            }
            else {
                return res.status(400).json({ error: 'Loại Quest này hiện chưa hỗ trợ.' });
            }

            return res.status(200).json({ success: true, data: resultData });
        }
        return res.status(400).json({ error: 'Hành động không hợp lệ' });
    } catch (error) {
        if (error.message === "401") return res.status(401).json({ error: 'Token không hợp lệ hoặc đã hết hạn.' });
        if (error.message.startsWith("429|")) {
            const retryAfter = parseFloat(error.message.split("|")[1]);
            return res.status(429).json({ error: 'RATE_LIMIT', retry_after: retryAfter });
        }
        if (error.message === "IGNORE_500") return res.status(200).json({ success: true, data: {} });

        return res.status(500).json({ error: error.message });
    }
}
