import express from "express";
import cors from "cors";
import featureFlagsRouter from "./routes/featureFlags.js";

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use("/api/feature-flags", featureFlagsRouter);

app.listen(port, () => {
  console.log(`Feature flag server running at http://localhost:${port}`);
});
