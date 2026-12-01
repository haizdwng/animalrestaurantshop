import { toast } from '@/shared/components/ui/Toast';

export async function copyText(text, message = 'Đã sao chép') {
  if (text == null || String(text).length === 0) return false;
  try {
    if (!navigator.clipboard?.writeText) throw new Error('Clipboard không khả dụng');
    await navigator.clipboard.writeText(String(text));
    toast(message, 'info');
    return true;
  } catch {
    toast('Không thể sao chép tự động. Hãy chọn và sao chép nội dung thủ công.', 'err');
    return false;
  };
};
