import { Request, Response, NextFunction } from "express";
import { parsePhoneNumber, isValidPhoneNumber } from "libphonenumber-js/min";
import {postcodeValidator} from "postcode-validator";

export function validateForm(req: Request, res: Response, next: NextFunction) {
    const { firstName, lastName, email, phone, address } = req.body;

    if (!firstName || firstName.trim() === "") {
        return res.status(400).json({
            message: "First Name must be required!"
        });
    }

    if (typeof firstName !== "string") {
        return res.status(400).json({
            message: "Name must be string!"
        });
    }

    if (typeof lastName !== "string") {
        return res.status(400).json({
            message: "Last Name must be string!"
        });
    }

    if (!email) {
        return res.status(400).json({
            message: "Email must be required!"
        });
    }

    if (!email.includes("@")) {
        return res.status(400).json({
            message: "Invalid email!"
        });
    }

    if (!phone) {
        return res.status(400).json({
            message: "Phone must be required!"
        });
    }

    if (!isValidPhoneNumber(phone)) {
        return res.status(400).json({
            message: "Invalid Phone Number",
        })
    }

    const phoneNumber = parsePhoneNumber(phone);
    const e164Regex = /^\+[1-9]\d{4,14}$/;
    e164Regex.test(phone) && phoneNumber.isValid();

    if (!address || !address.pincode) {
        return res.status(400).json({
            message: "Pincode must be required!"
        });
    }

    if (!postcodeValidator(address.pincode,'IN')) {
        return res.status(400).json({
            message: "Invalid pincode",
        })
    }

    next();
}