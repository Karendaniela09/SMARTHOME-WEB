import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../../app/contexts/AuthContext.jsx';
import { Button } from '../../../components/ui/Button.jsx';
import { Input } from '../../../components/ui/Input.jsx';

// Move regex patterns outside the component to keep the render function clean
const NAME_REGEX = /^[A-Za-zÀ-ÿ\s]+$/;

const AuthLogo = () => (
  <div className="grid h-14 w-14 place-items-center rounded-3xl bg-[#eff6ff] text-[#1866C1] shadow-sm">
    <svg viewBox="0 0 64 64" className="h-8 w-8" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 24L32 8L56 24V52C56 54.2091 54.2091 56 52 56H12C9.79086 56 8 54.2091 8 52V24Z" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M36 22L26 36H38L28 50" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </div>
);

export const LoginPage = () => {
  const { t } = useTranslation();
  
  // Incluimos la función del contexto aquí (asegúrate de que exista en tu AuthContext)
  const { login, register, forgotPassword } = useAuth();

  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [formError, setFormError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (isRegistering) {
      const nameTrim = name.trim();

      // 1. Validate Name
      if (!NAME_REGEX.test(nameTrim)) {
        setFormError(t('El nombre no puede contener números ni caracteres especiales'));
        return;
      }

      // 2. Validate Password Match
      if (password !== confirmPassword) {
        setFormError(t('Las contraseñas no coinciden'));
        return;
      }

      // 3. Validate Password Strength
      if (String(password).length < 8) {
        setFormError(t('La contraseña debe tener al menos 8 caracteres'));
        return;
      }
      if (!/\d/.test(password)) {
        setFormError(t('La contraseña debe incluir al menos un número'));
        return;
      }
      if (!/[^A-Za-z0-9]/.test(password)) {
        setFormError(t('La contraseña debe incluir al menos un carácter especial'));
        return;
      }

      await register(nameTrim, email, password);
    } else {
      await login(email, password);
    }
  };

  // Función corregida conectada a la lógica real de tu AuthContext
  const handleForgotPassword = async () => {
    if (!email) {
      setFormError(t('Por favor, ingresa tu correo electrónico primero para poder recuperarla.'));
      return;
    }

    try {
      setFormError(''); // Limpiamos errores anteriores
      
      if (forgotPassword) {
        await forgotPassword(email);
        alert(t('Se ha enviado un correo para restablecer tu contraseña. Revisa tu bandeja de entrada.'));
      } else {
        setFormError(t('La función de recuperación no está configurada en el AuthContext.'));
      }
    } catch (error) {
      setFormError(t('No se pudo enviar el correo de recuperación. Verifica los datos.'));
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle,_rgba(24,102,193,0.12),_transparent_25%)] flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="bg-white/95 dark:bg-[#111111] border border-[#e5e5e5] dark:border-[#111827] p-8 rounded-[32px] shadow-sm">
          
          {/* Header & Logo */}
          <div className="mb-8 text-center">
            <div className="flex items-center justify-center gap-4">
              <AuthLogo />
              <h1 className="text-[#1866C1] text-3xl font-semibold">{t('app.name')}</h1>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegistering && (
              <Input
                label={t('auth.name')}
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                validate={(v) => NAME_REGEX.test(String(v || '').trim()) ? '' : t('El nombre no puede contener números ni caracteres especiales')}
                validateOn="change"
              />
            )}

            <Input
              label={t('auth.email')}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Input
              label={t('auth.password')}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {isRegistering && (
              <Input
                label={t('auth.confirmPassword')}
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                validate={(v) => String(v) === String(password) ? '' : t('Las contraseñas no coinciden')}
                validateOn="change"
              />
            )}

            {formError && (
              <p className="text-red-500 text-sm font-medium">{formError}</p>
            )}

            {/* Botón Principal (Iniciar Sesión / Registrarse) */}
            <Button type="submit" className="w-full bg-[#1866C1] text-white rounded-full py-3 font-medium hover:bg-[#14529d] transition-colors">
              {isRegistering ? t('auth.register') : t('auth.login', 'Iniciar Sesión')}
            </Button>

            {/* Recuperar Contraseña centrado abajo del botón azul (Solo en Login) */}
            {!isRegistering && (
              <div className="text-center py-1">
                <button
                  type="button"
                  className="text-black dark:text-white hover:underline font-medium text-sm"
                  onClick={handleForgotPassword}
                >
                  {t('auth.forgotPassword', '¿Olvidaste tu contraseña?')}
                </button>
              </div>
            )}

            {/* Alternar entre Login y Registro */}
            <div className="text-center text-sm text-gray-500">
              <button
                type="button"
                className="text-[#1866C1] hover:underline font-medium"
                onClick={() => {
                  setIsRegistering(!isRegistering);
                  setFormError('');
                }}
              >
                {isRegistering ? t('auth.hasAccount', '¿Ya tienes cuenta? Inicia sesión') : t('auth.noAccount', '¿No tienes cuenta? Regístrate')}
              </button>
            </div>

            {/* Botón de Google */}
            <button
              type="button"
              className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 transition-colors"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" xmlns="http://www.w3.org/2000/svg">
                <path fill="#4285F4" d="M23.64 12.205c0-.78-.07-1.53-.2-2.255H12v4.27h6.511a5.57 5.57 0 0 1-2.42 3.655v3.037h3.911c2.285-2.105 3.64-5.2 3.64-8.707z"/>
                <path fill="#34A853" d="M12 24c3.24 0 5.96-1.08 7.95-2.915l-3.911-3.037c-1.08.72-2.475 1.15-4.039 1.15-3.11 0-5.74-2.11-6.68-4.96H1.38v3.13C3.36 21.3 7.37 24 12 24z"/>
                <path fill="#FBBC05" d="M5.32 14.248a7.16 7.16 0 0 1 0-4.496V6.62H1.38a11.94 11.94 0 0 0 0 10.758l3.94-3.13z"/>
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.96 1.19 15.24 0 12 0 7.37 0 3.36 2.7 1.38 6.62l3.94 3.13c.94-2.85 3.57-4.96 6.68-4.96z"/>
              </svg>
              <span>{t('Continue with Google')}</span>
            </button>
          </form>

        </div>
      </div>
    </div>
  );
};
