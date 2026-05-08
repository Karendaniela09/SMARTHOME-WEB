import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../../app/contexts/AuthContext.jsx';
import { Button } from '../../../components/ui/Button.jsx';
import { Input } from '../../../components/ui/Input.jsx';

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
    <div className="min-h-screen bg-[#f5f5f5] dark:bg-[#0f0f0f] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-[#1a1a1a] border border-[#e5e5e5] dark:border-[#333333] p-8">
          <div className="mb-8 text-center">
            <h1 className="text-[#1866C1] mb-2">{t('app.name')}</h1>
            <p className="text-[#666666] dark:text-[#a3a3a3]">{t('app.tagline')}</p>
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
