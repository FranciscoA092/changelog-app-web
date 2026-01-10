import { reactive, toRaw } from "vue";

interface ConfirmField {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  validation?: (value: string) => string | null;
}

interface ConfirmOptions {
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  fields?: ConfirmField[];
  action: (fieldValues?: Record<string, string>) => Promise<void>;
}

const state = reactive({
  open: false,
  loading: false,
  title: "",
  description: "",
  confirmText: "Confirmar",
  cancelText: "Cancelar",
  fields: [] as ConfirmField[],
  fieldValues: {} as Record<string, string>,
  fieldErrors: {} as Record<string, string>,
  action: null as
    | null
    | ((fieldValues?: Record<string, string>) => Promise<void>),
  resolve: null as null | ((value: boolean) => void),
});

export function useConfirmDialog() {
  function confirm(options: ConfirmOptions) {
    state.title = options.title ?? "Confirmação";
    state.description =
      options.description ?? "Tem certeza que deseja continuar?";
    state.confirmText = options.confirmText ?? "Confirmar";
    state.cancelText = options.cancelText ?? "Cancelar";
    state.fields = options.fields ?? [];
    state.action = options.action;

    // Reset field values and errors
    state.fieldValues = {};
    state.fieldErrors = {};
    state.fields.forEach((field) => {
      state.fieldValues[field.name] = "";
      state.fieldErrors[field.name] = "";
    });

    state.loading = false;
    state.open = true;

    return new Promise<boolean>((resolve) => {
      state.resolve = resolve;
    });
  }

  function updateFieldValue(fieldName: string, value: string | number) {
    state.fieldValues[fieldName] = String(value);
    // Clear error when user starts typing
    if (state.fieldErrors[fieldName]) {
      state.fieldErrors[fieldName] = "";
    }
  }

  function validateFields(): boolean {
    let isValid = true;

    state.fields.forEach((field) => {
      const value = state.fieldValues[field.name];

      // Check required fields
      if (field.required && (!value || value.trim() === "")) {
        state.fieldErrors[field.name] = `${field.label} é obrigatório`;
        isValid = false;
        return;
      }

      // Run custom validation
      if (field.validation && value) {
        const error = field.validation(value);
        if (error) {
          state.fieldErrors[field.name] = error;
          isValid = false;
        }
      }
    });

    return isValid;
  }

  async function onConfirm() {
    if (!state.action) return;

    // Validate fields if any exist
    if (state.fields.length > 0 && !validateFields()) {
      return;
    }

    try {
      state.loading = true;
      // Convert reactive object to plain object
      const fieldValues = toRaw(state.fieldValues);
      await state.action(fieldValues);
      close(true);
    } catch (error) {
      // Não fecha o dialog em caso de erro
      // Deixa aberto para nova tentativa
      state.loading = false;
      // Não chama close(false) aqui
    }
  }

  function close(result: boolean) {
    state.open = false;
    state.resolve?.(result);
    state.resolve = null;
    state.action = null;
    state.fields = [];
    state.fieldValues = {};
    state.fieldErrors = {};
  }

  // Helper function specifically for delete account confirmation
  function confirmDeleteAccount(action: (password: string) => Promise<void>) {
    let description =
      "A exclusão da sua conta apagará permanentemente todos os dados vinculados a ela, conforme nossa política de privacidade. \n\n";
    description += "Esta ação é irreversível. Deseja prosseguir?";

    return confirm({
      title: "Excluir Conta",
      description,
      confirmText: "Sim, Excluir Conta",
      cancelText: "Cancelar",
      fields: [
        {
          name: "password",
          label: "Senha Atual",
          type: "password",
          placeholder: "Digite sua senha atual",
          required: true,
          validation: (value: string) => {
            if (value.length < 8) {
              return "A senha deve ter pelo menos 8 caracteres";
            }
            return null;
          },
        },
      ],
      action: async (fieldValues) => {
        await action(fieldValues?.password || "");
      },
    });
  }

  return {
    state,
    confirm,
    confirmDeleteAccount,
    onConfirm,
    close,
    updateFieldValue,
    validateFields,
  };
}
