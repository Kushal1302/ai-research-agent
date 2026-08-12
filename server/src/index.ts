import { serve } from "@hono/node-server";
import { Context, Hono } from "hono";
import { researchGraph } from "./graph/workflow.js";
const app = new Hono();

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

app.post("/research", async (c: Context) => {
  const body = await c.req.json();
  console.log(body);
  const response = await researchGraph.invoke(
    {
      query: body.query,
    },
    {
      configurable: {
        thread_id: "1",
      },
    },
  );
  return c.json({ response });
});

serve(
  {
    fetch: app.fetch,
    port: 3000,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  },
);
