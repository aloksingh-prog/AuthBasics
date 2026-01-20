import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import unprotectedRoutes from "./routes/unprotected";
import authRoutes from "./routes/auth";
import cartRoutes from "./routes/cart";

const app = express();
const PORT = 8000;
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

// Routes
app.use(authRoutes);
app.use(cartRoutes);
app.use(unprotectedRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});