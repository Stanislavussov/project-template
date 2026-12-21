import { createServer } from "node:http";
import { createHandler } from "./app.js";
import { createContainer } from "./container.js";

const port = Number(process.env.PORT ?? 3000);
const server = createServer(createHandler(createContainer()));
server.listen(port, () => process.stdout.write(`listening on ${port}\n`));

// Containers stop with SIGTERM; close so in-flight requests finish.
process.on("SIGTERM", () => server.close(() => process.exit(0)));
