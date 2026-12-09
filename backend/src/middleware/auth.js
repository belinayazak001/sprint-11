import jwt from "jsonwebtoken";

export const requireAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // 1. Authorization başlığı yoksa veya "Bearer " ile başlamıyorsa -> 401
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      error: { message: "Yetkilendirme token'ı gerekli." },
    });
  }

  // 2. "Bearer " kısmını atıp token'ı al
  const token = authHeader.slice(7);

  try {
    // 3. Token'ı secret ile doğrula (decode değil, verify!)
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    // 4. Payload'daki sub'ı req.user = { id } olarak kaydet
    req.user = { id: payload.sub };

    next();
  } catch (err) {
    return res.status(401).json({
      error: { message: "Geçersiz veya süresi dolmuş token." },
    });
  }
};