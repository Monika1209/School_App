import { connectDB } from "../../lib/db"; 
export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const db = await connectDB();
    const [rows] = await db.execute("SELECT * FROM schools ORDER BY id DESC");
    res.status(200).json(rows);
  } catch (err) {
    console.error("DB read error:", err);
    res.status(500).json({ error: "DB error" });
  }
}
