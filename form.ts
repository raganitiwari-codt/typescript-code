import express, { Request, Response } from "express";
import formRouter from "./routes/formRoutes";

const app = express();
const PORT = 9020;

app.use(express.json());

app.use('/form', formRouter);

app.use("/", (req: Request, res: Response) => {
    res.send("This is my home page");
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});