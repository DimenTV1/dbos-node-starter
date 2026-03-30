// import { DBOS } from "@dbos-inc/dbos-sdk";
import Koa, { type Context } from 'koa';
import logger from 'koa-morgan';
import bodyParser from 'koa-bodyparser';
import path from 'path';
import Router from "@koa/router";
import send from "koa-send";

// dotenv.config();

// Welcome to DBOS!
// This is a template application built with DBOS and Koa.
// It shows you how to use DBOS to build durable workflows that are resilient to any failure.

export const app = new Koa();
app.use(bodyParser());
app.use(logger('tiny')); // Add request logging

const router = new Router();

const stepsEvent = "steps_event";

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
const taskWorkflow = DBOS.registerWorkflow(taskFunction);

// Here is the code for a durable workflow with three steps.
// DBOS workflows are resilient to any failure--if your program is crashed,
// interrupted, or restarted while running this workflow, the workflow
// automatically resumes from the last completed step.

// One interesting implementation detail: we use setEvent to publish the workflow's
// status to the frontend after each step completes, so you can observe what your workflow
// is doing in real time.



// This endpoint uses DBOS to idempotently launch a durable workflow

// This endpoint crashes the application. For demonstration purposes only :)
router.post("/crash", (_ctx: Context): void => {
  process.exit(1);
});

// This code serves the HTML readme from the root path.
router.get("/", async (ctx: Context) => {
  const filePath = path.resolve(__dirname, "..", "html", "app.html");
  try {
    await send(ctx, filePath, { root: '/' }); // Adjust root as needed
  } catch (err) {
    console.error(err);
    ctx.status = 500;
    ctx.body = 'Internal Server Error';
  }
});

// Apply routes to app
app.use(router.routes());
app.use(router.allowedMethods());

// Launch DBOS and start the Express.js server
async function main() {


  const PORT = parseInt(process.env.NODE_PORT || '3000');
  app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
  });
}

main().catch(console.log);
