import fs from 'fs';
import path from 'path';

export default function handler(req, res) {
    if (req.method !== 'GET') {
        return res.status(405).json({ error: 'Method Not Allowed' });
    }

    try {
        // SỬA LẠI ĐƯỜNG DẪN: Thêm chữ 'api' vào giữa vì file txt đang nằm trong api/data/
        const filePath = path.join(process.cwd(), 'api', 'data', 'notes.txt');

        const data = fs.readFileSync(filePath, 'utf8');

        // TRẢ VỀ TEXT THUẦN (send) thay vì json để form frontend đọc được ngay
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        return res.status(200).send(data);
    } catch (error) {
        return res.status(500).send('Không thể tải file lưu ý hoặc file không tồn tại.');
    }
}
