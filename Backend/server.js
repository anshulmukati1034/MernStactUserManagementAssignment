import dotenv from "dotenv";
dotenv.config(); 

import app from "./src/app.js";
import { connectDB } from "./src/config/db.js";

connectDB();

const PORT = process.env.PORT || 5009;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});