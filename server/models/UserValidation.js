import joi from "joi";

let UserValidation = joi.object({
  nama: joi.string().min(3).max(30).required(),
  email: joi.string().email().required(),
  sandi: joi
    .string()
    .min(6)
    .required()
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
    .message(
      "sandi harus punya huruf besar dan kecil, harus ada angka dan karakter unik"
    ),
});

export default UserValidation;
