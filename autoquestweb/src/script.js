// ==========================================
// 1. BIẾN TOÀN CỤC & ICONS
// ==========================================
const ICONS = {
    monitor: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>`,
    notes: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>`,
    sync: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg>`,
    play: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`,
    trash: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>`,
    user: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`,
    gift: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1" ry="1"></rect><path d="M12 8v13"></path><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"></path><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"></path></svg>`,
    circle: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle></svg>`,
    check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
    x: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`,
    alert: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`,
    stop: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`,
    moon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`,
    sun: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`
};

const MAX_TOKENS = 10;
let activeTokens = {}; 
const userId = localStorage.getItem('ares_user_id');
const username = localStorage.getItem('ares_username');

// ==========================================
// 2. KHỞI TẠO BẢO MẬT & MẶC ĐỊNH
// ==========================================

if (window.location.hostname !== "aqac.lol" && window.location.hostname !== "localhost" && window.location.hostname !== "127.0.0.1") {
    window.location.replace("https://aqac.lol" + window.location.pathname + window.location.search);
}

document.addEventListener('contextmenu', event => event.preventDefault());
document.onkeydown = function(e) {
    if(e.keyCode == 123 || (e.ctrlKey && e.shiftKey && (e.keyCode == 'I'.charCodeAt(0) || e.keyCode == 'C'.charCodeAt(0) || e.keyCode == 'J'.charCodeAt(0))) || (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0))) return false; 
};

iziToast.settings({ 
    timeout: 4000, 
    position: 'topRight', 
    transitionIn: 'fadeInDown', 
    transitionOut: 'fadeOutUp',
    theme: document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'
});

// ==========================================
// 3. QUẢN LÝ GIAO DIỆN (TABS, THEME, MODAL)
// ==========================================

// LOGIC CHUYỂN TAB MOBILE
function switchTab(tabName) {
    const layout = document.querySelector('.dashboard-layout');
    if (layout) layout.setAttribute('data-active-tab', tabName);
    
    document.getElementById('tab-btn-panel').classList.toggle('active', tabName === 'panel');
    document.getElementById('tab-btn-quests').classList.toggle('active', tabName === 'quests');
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('ares_theme', newTheme);
    iziToast.settings({ theme: newTheme === 'dark' ? 'dark' : 'light' });
    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) themeBtn.innerHTML = newTheme === 'dark' ? ICONS.sun : ICONS.moon;
}

function openTutorial() { document.getElementById('tutorialModal').style.display = 'flex'; document.getElementById('youtubeFrame').src = "https://www.youtube.com/embed/mJKpmX6w9Z0"; }
function closeTutorial() { document.getElementById('tutorialModal').style.display = 'none'; document.getElementById('youtubeFrame').src = ""; }
async function openNotes() { document.getElementById('notesModal').style.display = 'flex'; document.getElementById('notesContent').innerText = "Đang tải dữ liệu..."; try { const res = await fetch('/data/notes.txt'); document.getElementById('notesContent').innerText = await res.text(); } catch (error) { document.getElementById('notesContent').innerText = "Không thể tải được nội dung lưu ý."; } }
function closeNotes() { document.getElementById('notesModal').style.display = 'none'; }
function openDeleteModal() { document.getElementById('deleteModal').style.display = 'flex'; }
function closeDeleteModal() { document.getElementById('deleteModal').style.display = 'none'; }

function confirmDeleteTokens() {
    closeDeleteModal();
    for (const token in activeTokens) {
        for (const qId in activeTokens[token].intervals) clearInterval(activeTokens[token].intervals[qId]);
    }
    activeTokens = {};
    localStorage.removeItem('ares_multi_running');
    document.getElementById('tokensInput').value = '';
    document.getElementById('accountsContainer').innerHTML = '';
    syncDataToCloud();
    updateStatsUI();
    iziToast.success({ title: 'Hệ thống', message: 'Đã dọn dẹp bộ nhớ thành công.' });
}

// ==========================================
// 4. AUTH & CLOUD SYNC
// ==========================================

async function initAuth() {
    const unauthView = document.getElementById('unauthView');
    const authView = document.getElementById('authView');
    const navUser = document.getElementById('navUser');

    const savedTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const iconTheme = savedTheme === 'dark' ? ICONS.sun : ICONS.moon;
    const themeToggleBtn = `<button id="themeToggleBtn" onclick="toggleTheme()" style="background:transparent; border:none; cursor:pointer; margin-right:15px; color: var(--text-main);" title="Chuyển chế độ giao diện">${iconTheme}</button>`;

    if (userId && username) {
        unauthView.style.display = 'none';
        authView.style.display = 'flex';
        navUser.innerHTML = `
            <div style="display:flex; align-items:center;">
                ${themeToggleBtn}
                <span style="margin-right:15px; display:flex; align-items:center; gap:5px;">${ICONS.user} ${username}</span>
                <button onclick="logout()" class="btn btn-outline" style="margin: 0;">Đăng Xuất</button>
            </div>
        `;

        iziToast.info({ id: 'loadingToast', title: 'Hệ thống', message: 'Đang kết nối đám mây...', timeout: false, overlay: true, zindex: 999, position: 'center', close: false });

        try {
            const res = await fetch('/api/user', {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action: 'GET_DATA', userId: userId })
            });
            const data = await res.json();
            
            iziToast.hide({}, document.querySelector('#loadingToast'));
            if (data.error) return iziToast.error({ title: 'Lỗi', message: 'Không thể kết nối Firebase.' });

            if (data.runningState) localStorage.setItem('ares_multi_running', JSON.stringify(data.runningState));
            if (data.tokens && data.tokens.length > 0) document.getElementById('tokensInput').value = data.tokens.join('\n');
            
            iziToast.success({ title: 'Đồng bộ', message: 'Tải dữ liệu hoàn tất.' });
        } catch (e) { 
            iziToast.hide({}, document.querySelector('#loadingToast'));
            iziToast.error({ title: 'Lỗi', message: 'Không thể tải dữ liệu từ máy chủ.' });
        }
    } else {
        unauthView.style.display = 'flex';
        authView.style.display = 'none';
        navUser.innerHTML = themeToggleBtn; 
    }
}

function loginDiscord() { window.location.href = '/api/auth/login'; }
function logout() {
    localStorage.removeItem('ares_user_id'); localStorage.removeItem('ares_username'); localStorage.removeItem('ares_multi_running'); window.location.reload();
}

async function syncDataToCloud() {
    if (!userId) return;
    const currentTokens = document.getElementById('tokensInput').value.split('\n').map(t => t.trim()).filter(t => t !== '');
    const currentState = getRunningState();
    try { 
        await fetch('/api/user', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'SAVE_DATA', userId: userId, tokens: currentTokens, runningState: currentState }) }); 
    } catch (e) {}
}

function removeInvalidToken(invalidToken) {
    let currentTokens = document.getElementById('tokensInput').value.split('\n').map(t => t.trim()).filter(t => t !== '');
    currentTokens = currentTokens.filter(t => t !== invalidToken);
    document.getElementById('tokensInput').value = currentTokens.join('\n');
    syncDataToCloud(); 
}

function getRunningState() { return JSON.parse(localStorage.getItem('ares_multi_running') || '{}'); }
function saveRunningState(token, qId, data) {
    let state = getRunningState();
    if (!state[token]) state[token] = {};
    if (data === null) { delete state[token][qId]; if (Object.keys(state[token]).length === 0) delete state[token]; } 
    else { state[token][qId] = data; }
    localStorage.setItem('ares_multi_running', JSON.stringify(state));
    syncDataToCloud(); updateStatsUI(); 
}

function updateStatsUI() {
    let total = 0, running = 0, done = 0;
    for (const token in activeTokens) {
        const quests = activeTokens[token].quests || [];
        total += quests.length;
        quests.forEach(q => {
            const safeId = token.replace(/[^a-zA-Z0-9]/g, '');
            const statusEl = document.getElementById(`status-${safeId}-${q.id}`);
            if (statusEl) {
                const htmlStr = statusEl.innerHTML;
                if (htmlStr.includes("THÀNH CÔNG")) done++;
                else if (htmlStr.includes("Đang chạy") || htmlStr.includes("kết nối lại")) running++;
            }
        });
    }
    document.getElementById('stat-total').innerText = total;
    document.getElementById('stat-running').innerText = running;
    document.getElementById('stat-done').innerText = done;
}

window.onload = async () => {
    await initAuth();
    if (!userId) return; 
    const runningTokens = Object.keys(getRunningState());
    if (runningTokens.length > 0) {
        let inputTokens = document.getElementById('tokensInput').value.split('\n').map(t => t.trim()).filter(t => t !== '');
        document.getElementById('tokensInput').value = [...new Set([...inputTokens, ...runningTokens])].join('\n');
        await loadTokens(); 
    }
};

window.currentRegionFilter = 'VN';
window.handleRegionToggle = function() {
    const radios = document.getElementsByName('regionToggle');
    for (const radio of radios) {
        if (radio.checked) {
            window.currentRegionFilter = radio.value;
            break;
        }
    }
    
    // Xóa sạch lịch sử token hiện tại để quét lại từ đầu
    for (const token in activeTokens) {
        for (const qId in activeTokens[token].intervals) clearInterval(activeTokens[token].intervals[qId]);
    }
    activeTokens = {};
    document.getElementById('accountsContainer').innerHTML = '';
    
    const state = getRunningState();
    Object.keys(state).forEach(token => {
        saveRunningState(token, null);
    });
    
    updateStatsUI();
    loadTokens(); // Tự động quét lại
};

// ==========================================
// 5. AUTO QUEST LOGIC
// ==========================================

function toggleAccordion(id) { document.getElementById(`body-${id}`).classList.toggle('active'); }
window.toggleCategory = function(safeId, category, isChecked) {
    document.querySelectorAll(`.cb-${safeId}[data-category="${category}"]:not(:disabled)`).forEach(cb => cb.checked = isChecked);
};

async function callDiscordApi(token, payload) {
    payload.token = token;
    const res = await fetch('/api/quest', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    return await res.json();
}

async function loadTokens() {
    const rawText = document.getElementById('tokensInput').value;
    let tokensToProcess = rawText.split('\n').map(t => t.trim()).filter(t => t !== '');
    if (tokensToProcess.length === 0) return iziToast.warning({ title: 'Hệ thống', message: 'Vui lòng nhập Token.' });

    syncDataToCloud(); 
    let loadedCount = 0;

    for (const token of tokensToProcess) {
        if (activeTokens[token]) continue; 
        if (Object.keys(activeTokens).length >= MAX_TOKENS) {
            iziToast.error({ title: 'Quá tải', message: `Giới hạn ${MAX_TOKENS} token. Xin chờ giải phóng.` });
            break;
        }

        activeTokens[token] = { intervals: {}, quests: [] };
        const safeId = token.replace(/[^a-zA-Z0-9]/g, '');
        const shortToken = token.substring(0, 15) + '...';
        
        document.getElementById('accountsContainer').insertAdjacentHTML('beforeend', `
            <div class="token-group animate-slide-up" id="group-${safeId}">
                <div class="token-header" onclick="toggleAccordion('${safeId}')">
                    <span style="display:flex; align-items:center; gap:8px;">
                        ${ICONS.sync}
                        <span class="tk-name">Đang tải... (${shortToken})</span>
                    </span>
                    <span class="badge" id="badge-${safeId}">...</span>
                </div>
                <div class="token-body active" id="body-${safeId}">
                    <div id="quests-${safeId}">Đang nhận dữ liệu...</div>
                </div>
            </div>
        `);

        const data = await callDiscordApi(token, { action: 'GET_QUESTS', targetRegion: window.currentRegionFilter });
        
        if (data.error || data.message === "401: Unauthorized") {
            iziToast.error({ title: 'Lỗi Token', message: `Token ${shortToken} hỏng, tự động bỏ qua.` });
            document.getElementById(`group-${safeId}`).remove();
            removeInvalidToken(token);
            delete activeTokens[token];
            continue;
        }

        loadedCount++;
        document.querySelector(`#group-${safeId} .tk-name`).innerText = `${data.user?.username || "Unknown"} (${shortToken})`;

        const supportedTypes = ['WATCH_VIDEO', 'WATCH_VIDEO_ON_MOBILE', 'PLAY_ON_DESKTOP', 'STREAM_ON_DESKTOP', 'PLAY_ACTIVITY', 'PLAY_ON_XBOX', 'PLAY_ON_PLAYSTATION', 'ACHIEVEMENT_IN_ACTIVITY'];
        
        const validQuests = data.quests.filter(q => {
            if (q.id === '1412491570820812933') return false;
            const userStatus = q.user_status || q.userStatus || {};
            if (userStatus.completed_at || userStatus.completedAt) return false;
            const expStr = q.config?.expires_at || q.config?.expiresAt;
            if (expStr && new Date() > new Date(expStr)) return false;
            
            const taskConfig = q.config?.task_config_v2 || q.config?.taskConfigV2 || q.config?.task_config || q.config?.taskConfig || {};
            let taskType = taskConfig.type;
            if (!taskType) {
                const tasks = taskConfig.tasks || {};
                taskType = Object.keys(tasks)[0];
            }
            return supportedTypes.includes(taskType);
        });

        activeTokens[token].quests = validQuests;
        renderQuestsForToken(token, safeId, validQuests);

        const state = getRunningState();
        if (state[token]) resumeTokenTasks(token, safeId, state[token]);
    }
    
    if (loadedCount > 0) {
        iziToast.info({ title: 'Hệ thống', message: `Tải thành công ${loadedCount} token.` });
        
        // TỰ ĐỘNG CHUYỂN SANG TAB NHIỆM VỤ TRÊN MOBILE KHI LOAD XONG
        if(window.innerWidth <= 991) {
            switchTab('quests');
        }
    }
    updateStatsUI();
}

function renderQuestsForToken(token, safeId, quests) {
    const listContainer = document.getElementById(`quests-${safeId}`);
    const state = getRunningState();

    if (quests.length === 0) {
        listContainer.innerHTML = `<p style="text-align:center; padding:10px; font-weight:600; color:var(--secondary); display:flex; align-items:center; justify-content:center; gap:5px;">${ICONS.check} Đã hoàn thành mọi Quest!</p>`;
        document.getElementById(`badge-${safeId}`).innerText = 'Hoàn Thành';
        let currentTokens = document.getElementById('tokensInput').value.split('\n').map(t => t.trim()).filter(t => t !== token);
        document.getElementById('tokensInput').value = currentTokens.join('\n');
        delete activeTokens[token];
        syncDataToCloud();
        return;
    }

    document.getElementById(`badge-${safeId}`).innerText = `${quests.length} Quest`;
    let htmlOrbs = ''; let countOrbs = 0; let htmlDeco = ''; let countDeco = 0;
    
    let animDelay = 0;

    quests.forEach(q => {
        const config = q.config || {};
        const msgs = config.messages || {};
        const name = msgs.quest_name || msgs.game_title || q.id;
        
        const taskConfig = config.task_config_v2 || config.taskConfigV2 || config.task_config || config.taskConfig || {};
        let taskType = taskConfig.type;
        let target = taskConfig.target;
        if (!taskType) {
            const tasks = taskConfig.tasks || {};
            taskType = Object.keys(tasks)[0];
            target = tasks[taskType]?.target || 900;
        } else {
            target = target || 900;
        }
        
        const userStatus = q.user_status || q.userStatus || {};
        const currentProgress = userStatus.progress?.[taskType]?.value || 0;
        
        const assets = config.assets || {};
        let heroImg = assets.hero || '';
        if (heroImg) {
            if (heroImg.startsWith('quests/')) heroImg = 'https://cdn.discordapp.com/' + heroImg;
            else if (!heroImg.startsWith('http')) heroImg = 'https://cdn.discordapp.com/quests/' + q.id + '/' + heroImg;
        } else heroImg = 'https://i.imgur.com/0m18YC1.png';
        
        const expStr = config.expires_at || config.expiresAt;
        const expDate = expStr ? new Date(expStr).toLocaleDateString('vi-VN') : 'Không rõ';

        const region = q.region || 'US';
        const flagText = region === 'VN' ? '🇻🇳 VN' : (region === 'US' ? '🇺🇸 US' : region);
        const displayName = `<span style="font-size: 0.8em; padding: 2px 6px; border-radius: 4px; background: rgba(0,0,0,0.5); border: 1px solid var(--primary); margin-right: 5px;">${flagText}</span>${name}`;

        const rewards = config.rewards_config?.rewards || [];
        let rewardName = 'Vật phẩm';
        if (rewards.length > 0) {
            rewardName = rewards[0].messages?.name || (rewards[0].orb_quantity ? `${rewards[0].orb_quantity} Orbs` : 'Vật phẩm');
        }

        const isRunning = state[token] && state[token][q.id];
        const statusTxt = isRunning ? `Đang khôi phục...` : `Sẵn sàng`;
        const category = rewardName.toLowerCase().includes('orb') ? 'orb' : 'deco';
        
        const pct = Math.floor(Math.min((currentProgress / target) * 100, 100));

        const itemHtml = `
            <div class="quest-card animate-slide-up" style="animation-delay: ${animDelay}s" id="q-${safeId}-${q.id}">
                <div class="quest-bg" style="background-image: url('${heroImg}')"></div>
                <div class="quest-overlay">
                    <div class="quest-info">
                        <div class="quest-title">
                            <input type="checkbox" ${isRunning ? 'disabled checked' : ''} class="cb-${safeId}" 
                                data-qid="${q.id}" data-type="${taskType}" data-target="${target}" 
                                data-appid="${config.application?.id}" data-progress="${currentProgress}" data-category="${category}" data-region="${region}">
                            ${displayName}
                        </div>
                        <div class="quest-meta">Hết hạn: ${expDate}</div>
                        <div class="quest-meta" style="color: var(--warning);">Phần thưởng: ${rewardName}</div>
                        <div class="quest-status" id="status-${safeId}-${q.id}">${ICONS.sync} ${statusTxt}</div>
                    </div>
                    
                    <div class="circular-progress" id="circle-${safeId}-${q.id}" style="background: conic-gradient(var(--secondary) ${pct}%, rgba(255,255,255,0.2) 0);">
                        <div class="inner-circle" id="inner-circle-${safeId}-${q.id}">${pct}%</div>
                    </div>
                </div>
            </div>
        `;
        
        animDelay += 0.15;
        if (category === 'orb') { htmlOrbs += itemHtml; countOrbs++; } else { htmlDeco += itemHtml; countDeco++; }
    });

    let finalHtml = '';
    if (countOrbs > 0) finalHtml += `<h4 class="category-title"><input type="checkbox" onchange="toggleCategory('${safeId}', 'orb', this.checked)"> ${ICONS.circle} Thưởng Orb (${countOrbs})</h4>` + htmlOrbs;
    if (countDeco > 0) finalHtml += `<h4 class="category-title"><input type="checkbox" onchange="toggleCategory('${safeId}', 'deco', this.checked)"> ${ICONS.gift} Thưởng Vật phẩm (${countDeco})</h4>` + htmlDeco;
    listContainer.innerHTML = finalHtml;
}

async function startAll() {
    let tasksStarted = false;
    for (const [token, tokenData] of Object.entries(activeTokens)) {
        const safeId = token.replace(/[^a-zA-Z0-9]/g, '');
        const checkboxes = document.querySelectorAll(`.cb-${safeId}:checked:not(:disabled)`); 
        
        for (const cb of checkboxes) {
            tasksStarted = true;
            const qId = cb.dataset.qid, type = cb.dataset.type, target = parseInt(cb.dataset.target), appId = cb.dataset.appid, progress = parseInt(cb.dataset.progress), region = cb.dataset.region;

            const statusEl = document.getElementById(`status-${safeId}-${qId}`);
            statusEl.innerHTML = `${ICONS.sync} Đang đăng ký...`;
            statusEl.className = "quest-status warning";
            cb.disabled = true; 

            let enrollRes = await callDiscordApi(token, { action: 'ENROLL', questId: qId, region: region });
            
            if (enrollRes.error && enrollRes.error !== 'RATE_LIMIT' && !String(enrollRes.error).includes("403") && !String(enrollRes.error).includes("260000")) {
                statusEl.innerHTML = `${ICONS.x} ${enrollRes.error}`;
                statusEl.className = "quest-status error";
                continue;
            }

            saveRunningState(token, qId, { type, target, appId, current: progress, region: region });
            startTickInterval(token, safeId, qId, type, target, appId, region);
            await new Promise(r => setTimeout(r, 1500)); 
        }
    }
    if (!tasksStarted) iziToast.warning({ title: 'Hệ thống', message: 'Vui lòng chọn (tick) Quest cần chạy.' });
}

function resumeTokenTasks(token, safeId, savedQuests) {
    for (const [qId, data] of Object.entries(savedQuests)) {
        if (document.getElementById(`status-${safeId}-${qId}`)) startTickInterval(token, safeId, qId, data.type, data.target, data.appId, data.region);
    }
}

function checkTokenFullyCompleted(token, safeId) {
    if (!activeTokens[token]) return;
    const quests = activeTokens[token].quests;
    let allDone = true;
    for (const q of quests) {
        const statusEl = document.getElementById(`status-${safeId}-${q.id}`);
        if (statusEl && !statusEl.innerHTML.includes("THÀNH CÔNG")) { allDone = false; break; }
    }
    if (allDone) {
        iziToast.success({ title: 'Hoàn Tất', message: `Token đã xong 100% nhiệm vụ.` });
        let currentTokens = document.getElementById('tokensInput').value.split('\n').map(t => t.trim()).filter(t => t !== token);
        document.getElementById('tokensInput').value = currentTokens.join('\n');
        
        const groupEl = document.getElementById(`group-${safeId}`);
        if (groupEl) groupEl.remove();

        delete activeTokens[token];
        syncDataToCloud();
        updateStatsUI();
    }
}

function startTickInterval(token, safeId, qId, type, target, appId, region) {
    if(activeTokens[token] && activeTokens[token].intervals[qId]) clearInterval(activeTokens[token].intervals[qId]);
    const delay = (type === 'PLAY_ON_DESKTOP' || type === 'STREAM_ON_DESKTOP' || type === 'PLAY_ACTIVITY' || type === 'PLAY_ON_XBOX' || type === 'PLAY_ON_PLAYSTATION' || type === 'ACHIEVEMENT_IN_ACTIVITY') ? 60000 : 15000;
    
    const runTick = async () => {
        let curProg = getRunningState()[token]?.[qId]?.current || 0;
        let reg = region || getRunningState()[token]?.[qId]?.region || 'US';
        const statusEl = document.getElementById(`status-${safeId}-${qId}`);
        const circleEl = document.getElementById(`circle-${safeId}-${qId}`);
        const innerCircleEl = document.getElementById(`inner-circle-${safeId}-${qId}`);
        if (!statusEl) return;
        
        const res = await callDiscordApi(token, { action: 'TICK', questId: qId, taskType: type, target: target, appId: appId, currentProgress: curProg, region: reg });
        
        if (res.error === 'RATE_LIMIT') {
            statusEl.innerHTML = `${ICONS.stop} Rate Limit (${Math.ceil(res.retry_after)}s)...`;
            statusEl.className = "quest-status warning"; updateStatsUI(); return;
        }

        if (res.error) {
            const errStr = String(res.error);
            if (errStr.includes("403") || errStr.includes("260000")) {
                statusEl.innerHTML = `${ICONS.alert} Kết nối lại...`; statusEl.className = "quest-status warning";
                await callDiscordApi(token, { action: 'ENROLL', questId: qId, region: reg }); return; 
            }

            if (errStr.includes("401") || errStr.includes("404")) {
                statusEl.innerHTML = `${ICONS.x} Lỗi: ${res.error}`; statusEl.className = "quest-status error";
                if (activeTokens[token]) clearInterval(activeTokens[token].intervals[qId]);
                saveRunningState(token, qId, null); return;
            }

            statusEl.innerHTML = `${ICONS.alert} Mạng chập chờn...`; statusEl.className = "quest-status warning"; return;
        }

        statusEl.className = "quest-status";
        const actualProg = res.data?.progress?.[type]?.value || curProg;
        saveRunningState(token, qId, { type, target, appId, current: actualProg, region: reg });
        
        const barPct = Math.floor(Math.min((actualProg/target)*100, 100));
        circleEl.style.background = `conic-gradient(var(--secondary) ${barPct}%, rgba(255,255,255,0.2) 0)`;
        innerCircleEl.innerText = `${barPct}%`;
        statusEl.innerHTML = `${ICONS.play} Đang chạy: ${actualProg}/${target}s`;

        if (actualProg >= target || res.data?.completed_at) {
            if (activeTokens[token]) clearInterval(activeTokens[token].intervals[qId]);
            statusEl.innerHTML = `${ICONS.check} THÀNH CÔNG!`;
            statusEl.className = "quest-status success";
            saveRunningState(token, qId, null);
            checkTokenFullyCompleted(token, safeId);
        }
        updateStatsUI();
    };
    
    runTick(); 
    if (activeTokens[token]) activeTokens[token].intervals[qId] = setInterval(runTick, delay);
}
