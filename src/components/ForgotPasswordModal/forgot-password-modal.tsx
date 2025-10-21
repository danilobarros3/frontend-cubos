import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  initialValuesForgotPassword,
  validationForgotPasswordSchema,
} from "@/schemas/forgot-password.schema";
import { api } from "@/services/api";
import type { IForgotPassword } from "@/schemas/forgot-password.schema";
import { useFormik } from "formik";
import { useState } from "react";
import { toast } from "sonner";
import { Eye, EyeOff } from "lucide-react";

interface ForgotPasswordModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ForgotPasswordModal({ open, onOpenChange }: ForgotPasswordModalProps) {
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const forgotPasswordFormik = useFormik({
    initialValues: initialValuesForgotPassword,
    validationSchema: validationForgotPasswordSchema,
    onSubmit: (values) => {
      handleForgotPassword(values);
    },
  });

  async function handleForgotPassword(values: IForgotPassword) {
    setLoading(true);
    try {
      const response = await api.post("/api/auth/resetPassword", values);
      toast.success(response.data.message || "Senha redefinida com sucesso");
      onOpenChange(false);
      forgotPasswordFormik.resetForm();
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || "Erro ao redefinir senha";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  }

  const handleClose = () => {
    onOpenChange(false);
    forgotPasswordFormik.resetForm();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="bg-mauve-dark-300 border-mauve-dark-600 text-white">
        <DialogHeader>
          <DialogTitle className="text-white">Redefinir senha</DialogTitle>
          <DialogDescription className="text-mauve-dark-900">
            Digite seu e-mail e a nova senha para redefinir sua senha.
          </DialogDescription>
        </DialogHeader>
        
        <form
          onSubmit={forgotPasswordFormik.handleSubmit}
          className="flex flex-col gap-4"
        >
          <div className="flex flex-col space-y-2">
            <Label className="text-white">E-mail</Label>
            <Input
              type="email"
              placeholder="Digite seu e-mail"
              id="email"
              name="email"
              value={forgotPasswordFormik.values.email}
              onChange={forgotPasswordFormik.handleChange}
              onBlur={forgotPasswordFormik.handleBlur}
              disabled={loading}
              className="bg-mauve-dark-500 border-mauve-dark-600 text-white placeholder:text-mauve-dark-900"
            />
            {forgotPasswordFormik.touched.email && forgotPasswordFormik.errors.email && (
              <span className="text-red-500 text-sm">
                {forgotPasswordFormik.errors.email}
              </span>
            )}
          </div>

          <div className="flex flex-col space-y-2">
            <Label className="text-white">Nova senha</Label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Digite sua nova senha"
                id="newPassword"
                name="newPassword"
                value={forgotPasswordFormik.values.newPassword}
                onChange={forgotPasswordFormik.handleChange}
                onBlur={forgotPasswordFormik.handleBlur}
                disabled={loading}
                className="bg-mauve-dark-500 border-mauve-dark-600 text-white placeholder:text-mauve-dark-900 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-mauve-dark-900 hover:text-white transition-colors"
                disabled={loading}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4 cursor-pointer" />
                ) : (
                  <Eye className="h-4 w-4 cursor-pointer" />
                )}
              </button>
            </div>
            {forgotPasswordFormik.touched.newPassword && forgotPasswordFormik.errors.newPassword && (
              <span className="text-red-500 text-sm">
                {forgotPasswordFormik.errors.newPassword}
              </span>
            )}
          </div>

          <div className="flex gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={loading}
              className="flex-1 bg-mauve-dark-500 border-mauve-dark-600 text-white hover:bg-mauve-dark-600 cursor-pointer"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="flex-1 bg-purple-dark-900 hover:bg-purple-dark-800 text-white cursor-pointer"
            >
              {loading ? "Redefinindo..." : "Redefinir senha"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
