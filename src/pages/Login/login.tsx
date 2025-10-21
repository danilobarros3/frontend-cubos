import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  initialValuesLogin,
  validationLoginSchema,
} from "@/schemas/login.schema";
import { api } from "@/services/api";
import type { ILogin } from "@/types/login-types";
import { useFormik } from "formik";
import { useNavigate } from "react-router";
import { useState } from "react";
import { toast } from "sonner";
import { ForgotPasswordModal } from "@/components/ForgotPasswordModal/forgot-password-modal";

export function Login() {
  const [loading, setLoading] = useState(false);
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);
  const navigate = useNavigate();
  const loginFormik = useFormik({
    initialValues: initialValuesLogin,
    validationSchema: validationLoginSchema,
    onSubmit: (values) => {
      handleLogin(values);
    },
  });

  async function handleLogin(values: ILogin) {
    setLoading(true);
    try {
      const response = await api.post("/api/auth/login", values);
      if (response.data.access_token) {
        localStorage.setItem("token", response.data.access_token);
      }
      toast.success(response.data.message || "Login realizado com sucesso");
      navigate("/home");
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || "Erro ao fazer login";
      toast.error(errorMessage);
      console.error("Erro no login:", error);
    } finally {
      setLoading(false);
    }
  }

  const handleRegisterAccount = () => {
    navigate("/criar-conta");
  };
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
          onSubmit={loginFormik.handleSubmit}
          className="flex flex-col gap-6"
        >
          <div className="flex flex-col space-y-2">
            <Label className="text-white">E-mail</Label>
            <Input
              type="text"
              placeholder="Digite seu e-mail"
              id="email"
              name="email"
              value={loginFormik.values.email}
              onChange={loginFormik.handleChange}
              onBlur={loginFormik.handleBlur}
              disabled={loading}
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
              disabled={loading}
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
              onClick={() => setForgotPasswordOpen(true)}
            >
              Esqueci minha senha
            </span>
          </div>
          <Button
            type="submit"
            className="bg-purple-dark-900 hover:bg-purple-dark-800 text-white px-6 py-2 cursor-pointer"
            disabled={loading}
          >
            {loading ? "Entrando..." : "Entrar"}
          </Button>
          <div className="flex w-full justify-center items-center mt-2">
            <span
              className="text-purple-dark-1000 underline cursor-pointer hover:text-purple-dark-1100"
              onClick={handleRegisterAccount}
            >
              Não tem uma conta ainda? Cadastra-se
            </span>
          </div>
        </form>
      </div>
      
      <ForgotPasswordModal 
        open={forgotPasswordOpen} 
        onOpenChange={setForgotPasswordOpen} 
      />
    </div>
  );
}
