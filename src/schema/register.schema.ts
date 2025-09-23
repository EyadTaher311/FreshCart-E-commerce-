"use client"
import* as z from "zod"

export const registerSchema=z
.object({
    name:z.string().nonempty(" Field Can't Be Empty").min(2 , "must at least contain 2 characters").max(10, "must not contain more than 10 characters"),
    email:z.email().nonempty("Field Can't Be Empty"),
    password:z.string().nonempty("Field Can't Be Empty").min(6, "min length is 6 characters" ),
    rePassword:z.string().nonempty("Field Can't Be Empty"),
    phone:z.string().regex(/^(2|\+2){0,1}01[0125][0-9]{8}$/)
})
.refine((object) =>object.password===object.rePassword ,{
    path:['rePassword'],
    error: "passwords don't match !",
} )



export type registerSchemaType =z.infer< typeof registerSchema>
