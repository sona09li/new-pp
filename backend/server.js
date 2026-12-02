import express from "express";

const app = express();
const port = Number(process.env.PORT || 5000);

app.use(express.json());

app.get("/api", (_request, response) => {
  response.json({ message: "Welcome to the Northstar College API." });
});

app.get("/api/status", (_request, response) => {
  response.json({ status: "ok", message: "Express API is running." });
});

app.listen(port, () => {
  console.log(`API server listening on http://localhost:${port}`);
});
