import admin from 'firebase-admin';

// Khởi tạo Firebase 1 lần duy nhất để tránh lỗi trùng lặp app trên Serverless
if (!admin.apps.length) {
    try {
        admin.initializeApp({
            credential: admin.credential.cert({
                projectId: process.env.FIREBASE_PROJECT_ID,
                clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
                // Chú ý regex replace để fix lỗi xuống dòng của private key trên Vercel
                privateKey: process.env.FIREBASE_PRIVATE_KEY ? process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n') : undefined,
            })
        });
    } catch (error) {
        console.error('Firebase initialization error', error);
    }
}

export default async function handler(req, res) {
    // Luôn bọc Try Catch để nếu lỗi thì trả về JSON cho Frontend, KHÔNG ĐỂ SẬP SERVER
    try {
        if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });
        
        const { action, userId, tokens, runningState } = req.body;
        const db = admin.firestore();
        const userRef = db.collection('users').doc(userId);

        if (action === 'GET_DATA') {
            const doc = await userRef.get();
            if (!doc.exists) {
                return res.status(200).json({ tokens: [], runningState: {} });
            }
            return res.status(200).json(doc.data());
        }

        if (action === 'SAVE_DATA') {
            await userRef.set({
                tokens: tokens || [],
                runningState: runningState || {},
                updatedAt: admin.firestore.FieldValue.serverTimestamp()
            }, { merge: true });
            
            return res.status(200).json({ success: true });
        }

        return res.status(400).json({ error: 'Invalid Action' });

    } catch (error) {
        // Trả về JSON lỗi đàng hoàng để iziToast hiện màu đỏ thay vì sập thẳng Vercel
        console.error("API /user error:", error);
        return res.status(500).json({ error: error.message || 'Internal Server Error' });
    }
}
