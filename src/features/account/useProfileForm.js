import { useRef, useState } from 'react';
import { cleanOtp, hasErrors } from '@/shared/library/validate';
import { toast, toastError } from '@/shared/components/ui';
import { getPendingRequestCount } from '@/shared/library/api';

export const EMPTY = { value: '', current: '', next: '', confirm: '', otp: '' };
const VALUE_FIELDS = ['openid', 'username', 'name', 'playerName'];

export default function useProfileForm(onUser) {
  const [open, setOpen] = useState(null);
  const [f, setF] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const running = useRef(false);

  const show = (kind, initialValues = {}) => {
    if (running.current) return;
    setF({ ...EMPTY, ...initialValues });
    setErrors({});
    setOpen(kind);
  };

  const close = () => {
    if (running.current) return;
    setOpen(null);
    setF(EMPTY);
    setErrors({});
  };

  const set = (field) => (event) => {
    if (running.current) return;
    const value = field === 'otp' ? cleanOtp(event.target.value) : event.target.value;
    const resetOtp = open === 'openid' && field === 'value';
    setF((current) => ({ ...current, [field]: value, ...(resetOtp ? { otp: '' } : {}) }));
    setErrors((current) => ({ ...current, [field]: '', ...(resetOtp ? { otp: '' } : {}) }));
  };

  const submit = async (localErrors, call, message) => {
    if (running.current || getPendingRequestCount() > 0) return;
    if (hasErrors(localErrors)) return setErrors(localErrors);
    running.current = true;
    setBusy(true);
    setErrors({});
    try {
      const result = await call();
      if (result.user) onUser(result.user);
      toast(result.message || message);
      if (result.refreshFailed) toast('Đã lưu thay đổi nhưng chưa tải được thông tin mới. Hãy cập nhật lại tài khoản.', 'info');
      setOpen(null);
      setF(EMPTY);
    } catch (error) {
      if (error.field) setErrors((current) => ({ ...current, [VALUE_FIELDS.includes(error.field) ? 'value' : error.field]: error.message }));
      toastError(error);
    } finally {
      running.current = false;
      setBusy(false);
    };
  };

  return { open, f, errors, setErrors, busy, show, close, set, submit };
};
