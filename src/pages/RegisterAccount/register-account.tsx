import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  initialValuesRegisterAccount,
  validationRegisterAccountSchema,
} from "@/schemas/register-account.schema";
import { useFormik } from "formik";

export function RegisterAccount() {
  const registerAccountFormik = useFormik({
    initialValues: initialValuesRegisterAccount,
    validationSchema: validationRegisterAccountSchema,
    onSubmit: (values) => {
      console.log(values);
    },
  });
  return (
    <div
      className="flex-1 flex items-center justify-center px-4 relative"
      style={{
        background: `linear-gradient(
          0deg,
          rgba(18, 17, 19, 1) 0%,
          rgba(18, 17, 19, 0.46) 49%,
          rgba(18, 17, 19, 1) 100%
        ), url('/src/assets/login-background.png')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="bg-mauve-dark-300 rounded-sm p-6 w-full max-w-[412px] relative z-10">
        <form
          onSubmit={registerAccountFormik.handleSubmit}
          className="flex flex-col gap-6"
        >
          <div className="flex flex-col space-y-2">
            <Label className="text-white">Nome</Label>
            <Input
              type="text"
              placeholder="Digite seu nome"
              id="name"
              name="name"
              value={registerAccountFormik.values.name}
              onChange={registerAccountFormik.handleChange}
              onBlur={registerAccountFormik.handleBlur}
              disabled={registerAccountFormik.isSubmitting}
              className="bg-mauve-dark-500 border-mauve-dark-600 text-white placeholder:text-mauve-dark-900"
            />
            {registerAccountFormik.touched.name &&
              registerAccountFormik.errors.name && (
                <span className="text-red-500 text-sm">
                  {registerAccountFormik.errors.name}
                </span>
              )}
          </div>
          <div className="flex flex-col space-y-2">
            <Label className="text-white">E-mail</Label>
            <Input
              type="text"
              placeholder="Digite seu e-mail"
              id="email"
              name="email"
              value={registerAccountFormik.values.email}
              onChange={registerAccountFormik.handleChange}
              onBlur={registerAccountFormik.handleBlur}
              disabled={registerAccountFormik.isSubmitting}
              className="bg-mauve-dark-500 border-mauve-dark-600 text-white placeholder:text-mauve-dark-900"
            />
            {registerAccountFormik.touched.email &&
              registerAccountFormik.errors.email && (
                <span className="text-red-500 text-sm">
                  {registerAccountFormik.errors.email}
                </span>
              )}
          </div>

          <div className="flex flex-col space-y-2">
            <Label className="text-white">Senha</Label>
            <Input
              type="password"
              placeholder="Digite sua senha"
              id="password"
              name="password"
              value={registerAccountFormik.values.password}
              onChange={registerAccountFormik.handleChange}
              onBlur={registerAccountFormik.handleBlur}
              className="bg-mauve-dark-500 border-mauve-dark-600 text-white placeholder:text-mauve-dark-900"
            />
            {registerAccountFormik.touched.password &&
              registerAccountFormik.errors.password && (
                <span className="text-red-500 text-sm">
                  {registerAccountFormik.errors.password}
                </span>
              )}
          </div>
          <div className="flex flex-col space-y-2">
            <Label className="text-white">Confirmação de senha</Label>
            <Input
              type="password"
              placeholder="Digite sua confirmação de senha"
              id="confirmPassword"
              name="confirmPassword"
              value={registerAccountFormik.values.confirmPassword}
              onChange={registerAccountFormik.handleChange}
              onBlur={registerAccountFormik.handleBlur}
              className="bg-mauve-dark-500 border-mauve-dark-600 text-white placeholder:text-mauve-dark-900"
            />
            {registerAccountFormik.touched.confirmPassword &&
              registerAccountFormik.errors.confirmPassword && (
                <span className="text-red-500 text-sm">
                  {registerAccountFormik.errors.confirmPassword}
                </span>
              )}
          </div>

          <div className="flex w-full justify-end items-center mt-2">
            <Button
              type="submit"
              className="bg-purple-dark-900 hover:bg-purple-dark-800 text-white px-6 py-2"
            >
              {registerAccountFormik.isSubmitting
                ? "Cadastrando..."
                : "Cadastrar"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
