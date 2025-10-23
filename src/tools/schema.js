import { z as zod } from "zod";

export const loginSchema = zod.object({
    email: zod.string().email({message: "Email not correct"}),
    password: zod.string()
        .min(1, {message: "Password not correct"})
        .max(20, {message: "Password must have 20 symbols or less"})
})

export const signUpSchema = zod.object({
    username: zod.string()
        .min(1, {message: "First name is not correct"})
        .max(20, {message: "First name must have 20 symbols or less"}),
    name: zod.string().max(20, {message: "Last name must have 20 symbols or less"}),
    city: zod.string().max(20, {message: "Username must have 20 symbols or less"}),
    email: zod.string().email({message: "Email not correct"}),
    password: zod.string()
        .min(1, {message: "Password not correct"})
        .max(20, {message: "Password must have 20 symbols or less"}),
    repeatpassword: zod.string()
        .min(1, {message: "Repeat password"})
})
.refine((data) => data.password === data.repeatpassword, {
    message: "Passwords do not match",
    path: ["repeatpassword"],
});

export const recoverySchema = zod.object({
    email: zod.string().email({message: "Email not correct"}),
})

export const confirmSchema = zod.object({
    password: zod.string()
        .min(1, {message: "Password not correct"})
        .max(20, {message: "Password must have 20 symbols or less"}),
    repeatpassword: zod.string()
        .min(1, {message: "Repeat password"})
})
.refine((data) => data.password === data.repeatpassword, {
    message: "Passwords do not match",
    path: ["repeatpassword"],
});