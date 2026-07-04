import dotenv from"dotenv";
dotenv.config();
import express from 'express';
import cors from "cors";
import sessionMiddleware from "../config/session.js";
import cartRoutes from "../routers/cartRoutes.js"; 
import router from "../routers/otpRoutes.js";
import productRoutes from "../routers/productRoutes.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.json({limit: "16kb"}));
app.use(sessionMiddleware);
app.use(
    express.urlencoded({
        extended:true,
        limit: "16kb"
    })
);


app.use('/api', router);
//app.use("/api/cart", cartRoutes);
app.use("/uploads/images", express.static("uploads/images"));
app.use("/api", productRoutes);


export default app;