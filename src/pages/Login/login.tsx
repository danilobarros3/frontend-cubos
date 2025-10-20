import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { initialValuesLogin, validationLoginSchema } from "@/schemas/login.schema";
import { useFormik } from "formik";

export function Login() {
  const loginFormik = useFormik({
    initialValues: initialValuesLogin,
    validationSchema: validationLoginSchema,
    onSubmit: (values) => {
      console.log(values);
    },
  })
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
        <form onSubmit={loginFormik.handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col space-y-2">
            <Label className="text-white">Nome/E-mail</Label>
            <Input
              type="text"
              placeholder="Digite seu nome/E-mail"
              id="email"
              name="email"
              value={loginFormik.values.email}
              onChange={loginFormik.handleChange}
              onBlur={loginFormik.handleBlur}
              disabled={loginFormik.isSubmitting}
              className="bg-mauve-dark-500 border-mauve-dark-600 text-white placeholder:text-mauve-dark-900"
            />
            {loginFormik.touched.email && loginFormik.errors.email && (
              <span className="text-red-500 text-sm">
                {loginFormik.errors.email}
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
              value={loginFormik.values.password}
              onChange={loginFormik.handleChange}
              onBlur={loginFormik.handleBlur}
              className="bg-mauve-dark-500 border-mauve-dark-600 text-white placeholder:text-mauve-dark-900"
            />
            {loginFormik.touched.password && loginFormik.errors.password && (
              <span className="text-red-500 text-sm">
                {loginFormik.errors.password}
              </span>
            )}
          </div>

          <div className="flex w-full justify-between items-center mt-2">
            <span
              className="text-purple-dark-1000 underline cursor-pointer hover:text-purple-dark-1100"
              onClick={() => {}}
            >
              Esqueci minha senha
            </span>
            <Button 
              type="submit" 
              className="bg-purple-dark-900 hover:bg-purple-dark-800 text-white px-6 py-2"
            >
              {loginFormik.isSubmitting ? "Entrando..." : "Entrar"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}