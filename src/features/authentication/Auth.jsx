import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { IconAlertTriangle, IconArrowRight, IconShieldCheck } from '@tabler/icons-react';
import { cleanOtp, hasErrors, validate } from '@/shared/library/validate';
import { Button, Field, OtpButton, toast, toastError } from '@/shared/components/ui';
import { EMPTY_FORM, LAST_USER_KEY, SUBMIT_LABELS } from '@/features/authentication/config';
import StrengthBar from '@/shared/components/StrengthBar';
import AuthHeader from '@/features/authentication/AuthHeader';
import AuthLayout from '@/features/authentication/AuthLayout';
import * as api from '@/shared/library/api';

export default function Auth({ onAuthed }) {
  const location = useLocation();
  const navigate = useNavigate();
  const mode = location.pathname === '/register' ? 'register' : location.pathname === '/forgot' ? 'forgot' : 'login';
  const [form, setForm] = useState(() => ({ ...EMPTY_FORM, username: localStorage.getItem(LAST_USER_KEY) || '' }));
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [sentKey, setSentKey] = useState(null);
  const [caps, setCaps] = useState(false);
  const [remember, setRemember] = useState(() => Boolean(localStorage.getItem(LAST_USER_KEY)));
  const running = useRef(false);
  const active = useRef(true);
  const requestKey = JSON.stringify([mode, form.username, form.password, form.openid.trim()]);
  const sent = sentKey === requestKey;

  useEffect(() => {
    active.current = true;
    return () => { active.current = false; };
  }, []);
  useEffect(() => {
    setErrors({});
    setSentKey(null);
    setCaps(false);
    setForm((previous) => ({ ...EMPTY_FORM, username: previous.username }));
  }, [mode]);

  const set = (field) => (event) => {
    let value = event.target.value;
    if (field === 'otp') value = cleanOtp(value);
    else if (field === 'username') value = value.replace(/\s/g, '');
    setForm((previous) => ({ ...previous, [field]: value, ...(['username', 'password', 'openid'].includes(field) ? { otp: '' } : {}) }));
    if (['username', 'password', 'openid'].includes(field)) setSentKey(null);
    setErrors((previous) => ({ ...previous, [field]: '' }));
  };

  const setMode = (nextMode) => {
    if (nextMode === mode || running.current) return;
    navigate({ pathname: `/${nextMode}`, search: location.search });
  };

  const info = () => ({ username: form.username, password: form.password, openid: form.openid.trim() });
  const checkInfo = () => {
    const next = {
      username: validate.username(form.username),
      password: validate.password(form.password),
      confirm: form.confirm !== form.password ? 'Mật khẩu nhập lại không khớp' : '',
      openid: validate.openid(form.openid)
    };
    setErrors(next);
    return !hasErrors(next);
  };

  const check = () => {
    const next = {};
    if (mode === 'login') {
      if (!form.username) next.username = 'Nhập tên đăng nhập';
      if (!form.password) next.password = 'Nhập mật khẩu';
    } else {
      if (!checkInfo()) return false;
      next.otp = sent ? validate.otp(form.otp) : 'Bấm “Gửi mã xác thực” để nhận mã mới';
    };
    setErrors(next);
    return !hasErrors(next);
  };

  const finishLogin = async () => {
    const result = await api.login(form.username, form.password);
    if (remember) localStorage.setItem(LAST_USER_KEY, form.username);
    else localStorage.removeItem(LAST_USER_KEY);
    toast(result.message);
    onAuthed(result.user);
  };

  const submit = async (event) => {
    event.preventDefault();
    if (running.current || api.getPendingRequestCount() > 0 || !check()) return;
    running.current = true;
    setLoading(true);
    try {
      if (mode === 'login') await finishLogin();
      else if (mode === 'register') {
        const result = await api.signup({ ...info(), otp: form.otp });
        toast(result.message || 'Đăng ký thành công');
        try {
          await finishLogin();
        } catch (error) {
          toastError(error);
          navigate({ pathname: '/login', search: location.search }, { replace: true });
        };
      } else {
        const result = await api.resetPassword({ ...info(), otp: form.otp });
        toast(result.message);
        navigate({ pathname: '/login', search: location.search }, { replace: true });
      };
    } catch (error) {
      if (active.current && error.field) setErrors((previous) => ({ ...previous, [error.field]: error.message }));
      toastError(error);
    } finally {
      running.current = false;
      if (active.current) setLoading(false);
    };
  };

  return (
    <AuthLayout>
      <AuthHeader mode={mode} onMode={setMode} />
      <form onSubmit={submit} noValidate className='space-y-4'>
        <Field label='Tên đăng nhập' value={form.username} onChange={set('username')} error={errors.username} autoComplete='username' autoCapitalize='none' placeholder='username' disabled={loading} />
        <Field
          label={mode === 'forgot' ? 'Mật khẩu mới' : 'Mật khẩu'}
          placeholder={mode === 'forgot' ? 'newpassword' : 'password'}
          type='password'
          value={form.password}
          onChange={set('password')}
          error={errors.password}
          autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
          onKeyUp={(event) => setCaps(event.getModifierState?.('CapsLock'))}
          onBlur={() => setCaps(false)}
          disabled={loading}
        />
        {caps && <p className='-mt-2 flex items-center gap-1.5 text-[11px] text-coin'><IconAlertTriangle size={14} /> Caps Lock đang bật</p>}
        {mode !== 'login' && (
          <>
            <StrengthBar value={form.password} />
            <Field label='Nhập lại mật khẩu' type='password' value={form.confirm} onChange={set('confirm')} error={errors.confirm} autoComplete='new-password' disabled={loading} />
            <Field
              label='Mã người chơi'
              hint='Cài đặt → con mèo dưới cùng bên phải'
              placeholder='openid'
              value={form.openid}
              onChange={set('openid')}
              error={errors.openid}
              autoCapitalize='none'
              disabled={loading}
              right={<OtpButton target={form.openid.trim()} requestKey={requestKey} send={() => mode === 'register' ? api.signupOtp(info()) : api.passwordOtp(info())} check={checkInfo} onSent={() => setSentKey(requestKey)} />}
            />
            {sent ? (
              <Field label='Mã xác thực' hint='Cài đặt → phản hồi' maxLength={12} autoCapitalize='characters' autoFocus autoComplete='one-time-code' placeholder='XXXXXXXXXXXX' value={form.otp} onChange={set('otp')} error={errors.otp} disabled={loading} className='animate-rise [&_input]:text-center [&_input]:tracking-[0.2em]' />
            ) : (
              <p className={`flex items-center gap-2 rounded-lg border border-dashed p-3 text-[11px] ${errors.otp ? 'border-bad/60 text-bad' : 'border-line text-mute'}`}>
                <IconShieldCheck size={16} className='shrink-0' /> {errors.otp || 'Điền thông tin rồi bấm “Gửi mã xác thực”.'}
              </p>
            )}
          </>
        )}
        {mode === 'login' && (
          <div className='flex flex-wrap items-center justify-between gap-3'>
            <label className='flex cursor-pointer items-center gap-2 text-xs text-mute'>
              <input type='checkbox' checked={remember} onChange={(event) => setRemember(event.target.checked)} className='size-4 accent-lime' /> Nhớ tên đăng nhập
            </label>
            <button type='button' disabled={loading} onClick={() => setMode('forgot')} className='cursor-pointer text-xs text-mute underline hover:text-lime'>Quên mật khẩu?</button>
          </div>
        )}
        <Button type='submit' loading={loading} className='min-h-12 w-full'>
          {SUBMIT_LABELS[mode]} <IconArrowRight size={16} />
        </Button>
      </form>
    </AuthLayout>
  );
};
