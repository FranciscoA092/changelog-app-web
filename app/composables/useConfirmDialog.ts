import { reactive } from "vue";

interface ConfirmOptions {
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  action: () => Promise<void>;
}

const state = reactive({
  open: false,
  loading: false,
  title: "",
  description: "",
  confirmText: "Confirmar",
  cancelText: "Cancelar",
  action: null as null | (() => Promise<void>),
  resolve: null as null | ((value: boolean) => void),
});

export function useConfirmDialog() {
  function confirm(options: ConfirmOptions) {
    state.title = options.title ?? "Confirmação";
    state.description =
      options.description ?? "Tem certeza que deseja continuar?";
    state.confirmText = options.confirmText ?? "Confirmar";
    state.cancelText = options.cancelText ?? "Cancelar";
    state.action = options.action;

    state.loading = false;
    state.open = true;

    return new Promise<boolean>((resolve) => {
      state.resolve = resolve;
    });
  }

  async function onConfirm() {
    if (!state.action) return;

    try {
      state.loading = true;
      await state.action();
      close(true);
    } catch (error) {
      close(false);
      throw error;
    } finally {
      state.loading = false;
    }
  }

  function close(result: boolean) {
    state.open = false;
    state.resolve?.(result);
    state.resolve = null;
    state.action = null;
  }

  return {
    state,
    confirm,
    onConfirm,
    close,
  };
}
