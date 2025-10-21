import * as yup from "yup";

export interface IForgotPassword {
  email: string;
  newPassword: string;
}

export const initialValuesForgotPassword: IForgotPassword = {
  email: "",
  newPassword: "",
};

export const validationForgotPasswordSchema = yup.object({
  email: yup
    .string()
    .email("E-mail inválido")
    .required("E-mail é obrigatório"),
  newPassword: yup
    .string()
    .min(6, "A senha deve ter pelo menos 6 caracteres")
    .required("Nova senha é obrigatória"),
});
