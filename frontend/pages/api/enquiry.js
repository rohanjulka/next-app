import fs from 'fs';
import path from 'path';

export default function handler(req, res) {
  if (req.method === 'POST') {
    const dataDir = path.join(process.cwd(), 'data');
    if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);
    const file = path.join(dataDir, 'enquiries.json');
    const body = req.body || {};
    const entry = { id: Date.now(), ...body, createdAt: new Date().toISOString() };
    let arr = [];
    try { arr = JSON.parse(fs.readFileSync(file, 'utf8') || '[]'); } catch(e) { arr = []; }
    arr.push(entry);
    fs.writeFileSync(file, JSON.stringify(arr, null, 2));
    res.status(201).json({ success: true, entry });
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}
