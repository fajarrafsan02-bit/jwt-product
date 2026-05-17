import { logger } from "./logging.js";
import { PrismaClient } from "@prisma/client"

export const prismaClient = new PrismaClient({
    log: [
        {
            emit: "event",
            level: "error"
        },
        {
            emit: "event",
            level: "info"
        },
        {
            emit: "event",
            level: "query"
        },
        {
            emit: "event",
            level: "warn"
        }
    ]
});

prismaClient.$on("error", (e) => {
    logger.info(e);
});

prismaClient.$on("info", (e) => {
    logger.info(e);
});

prismaClient.$on("query", (e) => {
    logger.info("Prisma Client", {
        query: e.query,
        params: e.params,
        duration: e.duration
    });
});

prismaClient.$on("warn", (e) => {
    logger.info(e);
});




