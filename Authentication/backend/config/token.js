import jwt from "jsonwebtoken";

const generateToken = (id) => {
  const token = jwt.sign(
    { id }, // ✅ Payload is an object
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  return token;
};

export default generateToken;