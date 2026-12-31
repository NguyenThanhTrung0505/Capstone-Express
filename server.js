import express from "express";
import rootRoutes from "./src/routes/root.routes";
import { FE_URL, PORT } from "./src/common/constant/app.constant";
import { appError } from "./src/common/helpers/appError.helper";
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(
    cors({
        origin: [FE_URL],
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
        credentials: true,
    }),
);
app.use("/api", rootRoutes);
app.use(appError);

app.listen(PORT, () => {
    console.log(`App listening on port ${PORT}`);
});
