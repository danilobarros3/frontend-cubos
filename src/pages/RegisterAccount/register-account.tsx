import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  initialValuesRegisterAccount,
  validationRegisterAccountSchema,
} from "@/schemas/register-account.schema";
import { api } from "@/services/api";
import type { IRegisterAccount } from "@/types/register-account-types";
import { useFormik } from "formik";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export function RegisterAccount() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const registerAccountFormik = useFormik({
    initialValues: initialValuesRegisterAccount,
    validationSchema: validationRegisterAccountSchema,
    onSubmit: (values) => {
      registerAccount(values);
    },
  });

  async function registerAccount(values: IRegisterAccount) {
    setLoading(true);
    try {
      const response = await api.post("/api/users/createUser", values);
      toast.success(response.data.message || "Conta criada com sucesso");
      navigate("/");
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || "Erro ao criar conta";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  }

  const handleLogin = () => {
    navigate("/");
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
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Digite sua senha"
                id="password"
                name="password"
                value={registerAccountFormik.values.password}
                onChange={registerAccountFormik.handleChange}
                onBlur={registerAccountFormik.handleBlur}
                className="bg-mauve-dark-500 border-mauve-dark-600 text-white placeholder:text-mauve-dark-900 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-mauve-dark-900 hover:text-white transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4 cursor-pointer" />
                ) : (
                  <Eye className="h-4 w-4 cursor-pointer" />
                )}
              </button>
            </div>
            {registerAccountFormik.touched.password &&
              registerAccountFormik.errors.password && (
                <span className="text-red-500 text-sm">
                  {registerAccountFormik.errors.password}
                </span>
              )}
          </div>
          <div className="flex flex-col space-y-2">
            <Label className="text-white">Confirmação de senha</Label>
            <div className="relative">
              <Input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Digite sua confirmação de senha"
                id="confirmPassword"
                name="confirmPassword"
                value={registerAccountFormik.values.confirmPassword}
                onChange={registerAccountFormik.handleChange}
                onBlur={registerAccountFormik.handleBlur}
                className="bg-mauve-dark-500 border-mauve-dark-600 text-white placeholder:text-mauve-dark-900 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-mauve-dark-900 hover:text-white transition-colors"
              >
                {showConfirmPassword ? (
                  <EyeOff className="h-4 w-4 cursor-pointer" />
                ) : (
                  <Eye className="h-4 w-4 cursor-pointer" />
                )}
              </button>
            </div>
            {registerAccountFormik.touched.confirmPassword &&
              registerAccountFormik.errors.confirmPassword && (
                <span className="text-red-500 text-sm">
                  {registerAccountFormik.errors.confirmPassword}
                </span>
              )}
          </div>

          <div className="flex w-full justify-center items-center">
            <span
              className="text-purple-dark-1000 underline cursor-pointer hover:text-purple-dark-1100"
              onClick={handleLogin}
            >
              Já tem uma conta? Faça login
            </span>
          </div>

          <div className="flex w-full justify-end items-center mt-2">
            <Button
              type="submit"
              className="bg-purple-dark-900 hover:bg-purple-dark-800 text-white px-6 py-2 cursor-pointer"
              disabled={loading}
            >
              {loading ? "Cadastrando..." : "Cadastrar"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
