import express from "express";
import rootRoutes from "./src/routes/root.routes";
import { PORT } from "./src/common/constant/app.constant";
import { appError } from "./src/common/helpers/appError.helper";
import cookieParser from "cookie-parser";

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use("/api", rootRoutes);
app.use(appError);

app.listen(PORT, () => {
    console.log(`App listening on port ${PORT}`);
});
