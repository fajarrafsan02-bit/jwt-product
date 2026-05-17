import { logger } from "./src/application/logging.js";
import { app } from "./src/application/web.js";

app.listen(3000, () => {
    logger.info("App Start");
});