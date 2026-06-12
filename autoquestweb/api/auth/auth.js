import admin from 'firebase-admin';

// Khởi tạo Firebase Admin một lần duy nhất để tránh lỗi trùng lặp trên Serverless
if (!admin.apps.length) {
    admin.initializeApp({
        credential: admin.credential.cert({
            projectId: process.env.FIREBASE_PROJECT_ID,
            clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
            // Vercel lưu xuống dòng dưới dạng \n, cần replace để Firebase đọc được
            privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
        })
    });
}

const db = admin.firestore();

export default async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });

    const { action, userId, tokens } = req.body;

    if (!userId) return res.status(400).json({ error: 'Missing userId' });

    try {
        const userRef = db.collection('ares_users').doc(userId);

        if (action === 'GET_DATA') {
            const doc = await userRef.get();
            if (!doc.exists) {
                return res.status(200).json({ tokens: [] });
            }
            return res.status(200).json({ tokens: doc.data().tokens || [] });
        }

        if (action === 'SAVE_TOKENS') {
            // Lưu đè mảng tokens vào database
            await userRef.set({ tokens: tokens, updatedAt: new Date().toISOString() }, { merge: true });
            return res.status(200).json({ success: true });
        }

        return res.status(400).json({ error: 'Action không hợp lệ' });

    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
