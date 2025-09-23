import* as z from "zod"

export const loginSchema=z
.object({
   
    email:z.email().nonempty("Field Can't Be Empty"),
    password:z.string().nonempty("Field Can't Be Empty").min(6, "min length is 6 characters" ),

})





export type loginSchemaForm =z.infer< typeof loginSchema>
