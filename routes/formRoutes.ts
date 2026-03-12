import express, { Request, Response } from "express";
import { validateForm } from "../middleware/formValidation";
import { IUser } from '/Users/codttechnologies/Documents/Node Js Codes/Form In Typescript/interfaces/userInterface';
const router = express.Router();

let users:IUser[]=[];

router.get('/',(req:Request, res:Response)=>{
    res.json(users)
})

router.post('/', validateForm, (req: Request, res: Response) => {
    const newUser: IUser = req.body;
    users.push(newUser);
    res.status(201).json({
        message: "Form submitted successfully!",
        user: req.body
    });
});

export default router;