import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../../app/contexts/AuthContext.jsx';
import { Button } from '../../../components/ui/Button.jsx';
import { Input } from '../../../components/ui/Input.jsx';

const AuthLogo = () => (
  <div className="grid h-14 w-14 place-items-center rounded-3xl bg-[#eff6ff] text-[#1866C1] shadow-sm shadow-[#1866C1]/10 dark:bg-[#111827] dark:text-[#bfdbfe]">
    <svg viewBox="0 0 64 64" className="h-8 w-8" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 24L32 8L56 24V52C56 54.2091 54.2091 56 52 56H12C9.79086 56 8 54.2091 8 52V24Z" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M36 22L26 36H38L28 50" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>
);

export const LoginPage = () => {
  const { t } = useTranslation();
  const { login, register } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [formError, setFormError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    setFormError('');

    if (isRegistering) {
      // Validate name: no numbers or special characters (allow accents and spaces)
      const nameTrim = name.trim();
      const nameValid = /^[A-Za-zÀ-ÿ\s]+$/.test(nameTrim);
      if (!nameValid) {
        setFormError('El nombre no puede contener números ni caracteres especiales');
        return;
      }

      // Validate password match
      if (password !== confirmPassword) {
        setFormError('Las contraseñas no coinciden');
        return;
      }

      // Validate password strength (at least 8 chars, number and special char)
      if (String(password).length < 8) {
        setFormError('La contraseña debe tener al menos 8 caracteres');
        return;
      }
      if (!/\d/.test(password)) {
        setFormError('La contraseña debe incluir al menos un número');
        return;
      }
      if (!/[^A-Za-z0-9]/.test(password)) {
        setFormError('La contraseña debe incluir al menos un carácter especial');
        return;
      }

      await register(nameTrim, email, password);
    } else {
      await login(email, password);
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle,_rgba(24,102,193,0.12),_transparent_25%),radial-gradient(circle_at_top_right,_rgba(135,206,235,0.08),_transparent_18%)] dark:bg-[#05060a] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white/95 dark:bg-[#111111] border border-[#e5e5e5] dark:border-[#111827] p-8 rounded-[32px] shadow-2xl shadow-slate-900/10">
          <div className="mb-8 text-center">
            <div className="flex items-center justify-center gap-4">
              <AuthLogo />
              <h1 className="text-[#1866C1] text-3xl font-semibold">{t('app.name')}</h1>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegistering && (
              <Input
                label={t('auth.name')}
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                validate={(v) => (/^[A-Za-zÀ-ÿ\s]+$/.test(String(v || '').trim()) ? '' : 'El nombre no puede contener números ni caracteres especiales')}
                validateOn="change"
              />
            )}

            <Input label={t('auth.email')} type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

            <Input label={t('auth.password')} type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />

            {isRegistering && (
              <Input
                label={t('auth.confirmPassword')}
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                validate={(v) => (String(v) === String(password) ? '' : 'Las contraseñas no coinciden')}
                validateOn="change"
              />
            )}

            {formError && <div className="text-sm text-[#dc2626]">{formError}</div>}

            <Button type="submit" variant="primary" className="w-full">
              {isRegistering ? t('auth.register') : t('auth.login')}
            </Button>

            <button
              type="button"
              className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-100 dark:hover:bg-[#181c28]"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" xmlns="http://www.w3.org/2000/svg">
                <path fill="#4285F4" d="M23.64 12.205c0-.78-.07-1.53-.2-2.255H12v4.27h6.34c-.275 1.5-1.05 2.775-2.24 3.63v3.02h3.62c2.12-1.96 3.34-4.85 3.34-8.66z" />
                <path fill="#34A853" d="M12 24c2.96 0 5.44-.98 7.25-2.64l-3.62-3.02c-1 .68-2.27 1.08-3.63 1.08-2.79 0-5.16-1.88-6-4.42H2.3v2.77C4.13 21.97 7.76 24 12 24z" />
                <path fill="#FBBC05" d="M6 14.99c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V8.04H2.3A11.98 11.98 0 0 0 0 12.9c0 1.95.47 3.8 1.3 5.46l3.7-2.37z" />
                <path fill="#EA4335" d="M12 4.79c1.61 0 3.05.55 4.18 1.64l3.14-3.14C17.44 1.58 14.96.5 12 .5 7.76.5 4.13 2.53 2.3 5.6l3.7 2.77C6.84 6.88 9.21 4.79 12 4.79z" />
              </svg>
              {isRegistering ? 'Registrarse con Google' : 'Iniciar sesión con Google'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button type="button" onClick={() => setIsRegistering(!isRegistering)} className="text-sm text-[#1866C1] hover:underline">
              {isRegistering ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate'}
            </button>
          </div>

          {!isRegistering && (
            <div className="mt-4 text-center">
              <button type="button" className="text-sm text-[#666666] dark:text-[#a3a3a3] hover:underline">{t('auth.forgotPassword')}</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
