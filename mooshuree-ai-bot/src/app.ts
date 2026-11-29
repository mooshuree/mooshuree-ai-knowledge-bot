import express from "express";
import routes from "./routes";
import { requestLogger } from "./middlewares/request-logger.middleware";
import { errorHandler, notFoundHandler } from "./middlewares/error.middleware";

const app = express();

app.use(requestLogger);
app.use(express.json());

app.use("/api", routes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
