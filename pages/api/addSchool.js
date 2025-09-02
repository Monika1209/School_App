import { createRouter } from "next-connect";
import multer from "multer";
import path from "path";
import { connectDB } from "../../lib/db"; 

const upload = multer({
  storage: multer.diskStorage({
    destination: path.join(process.cwd(), "public", "schoolImages"),
    filename: (req, file, cb) => {
      cb(null, Date.now() + path.extname(file.originalname));
    },
  }),
});

const filePath = req.file
  ? `/schoolImages/${req.file.filename}`
  : "/schoolImages/default.jpg";


const apiRoute = createRouter({
  onError(error, req, res) {
    res.status(501).json({ error: `Error: ${error.message}` });
  },
  onNoMatch(req, res) {
    res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  },
});

apiRoute.use(upload.single("image"));

apiRoute.get(async (req, res) => {
  try {
    const db = await connectDB();
    const [rows] = await db.execute("SELECT * FROM schools ORDER BY id DESC");
    res.status(200).json(rows);
  } catch (err) {
    console.error("DB read error:", err);
    res.status(500).json({ error: "DB error" });
  }
});

apiRoute.post(async (req, res) => {
  const { name, address, city, state, contact, email_id } = req.body;

  if (!name || !address || !city || !state || !contact || !email_id) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const filePath = req.file
    ? `/schoolImages/${req.file.filename}`
    : "/schoolImages/default.jpg";

  try {
    const db = await connectDB();
    const [result] = await db.execute(
      `INSERT INTO schools (name, address, city, state, contact, image, email_id) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [name, address, city, state, contact, filePath, email_id]
    );

    res.status(200).json({
      message: "School added successfully",
      school: {
        id: result.insertId,
        name,
        address,
        city,
        state,
        contact,
        image: filePath,
        email_id,
      },
    });
  } catch (err) {
    console.error("DB insert error:", err);
    res.status(500).json({ error: "DB insert error" });
  }
});

export default apiRoute.handler();

export const config = {
  api: {
    bodyParser: false,
  },
};
