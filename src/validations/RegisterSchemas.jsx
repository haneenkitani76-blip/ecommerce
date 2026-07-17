  import * as yup from "yup"
 export const registerSchema = yup.object({
    userName:yup.string().required().min(3).max(10),
    fullName:yup.string().required(),
    email:yup.string().required(),
    password:yup.string().required(),
    phonNumber:yup.string().required(),
  })