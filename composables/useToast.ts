export interface Toast {
  id: number;
  message: string;
  tone: 'success' | 'info' | 'error';
}

let counter = 0;

export function useToast() {
  const toasts = useState<Toast[]>('mp:toasts', () => []);

  function dismiss(id: number) {
    toasts.value = toasts.value.filter((t) => t.id !== id);
  }

  function push(message: string, tone: Toast['tone'] = 'success') {
    const id = ++counter;
    toasts.value = [...toasts.value.slice(-2), { id, message, tone }];
    if (import.meta.client) setTimeout(() => dismiss(id), 3800);
  }

  return { toasts, push, dismiss };
}
