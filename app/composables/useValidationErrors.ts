import type { LaravelValidationErrors } from "~/types/api";

export function useValidationErrors() {
  const errors = ref<LaravelValidationErrors["errors"]>({});

  function hasError(attribute: string) {
    return !!errors.value[attribute];
  }

  function getError(attribute: string) {
    return errors.value[attribute]?.join(" ") ?? undefined;
  }

  function cleanErrors() {
    errors.value = {};
  }

  return {
    errors,
    hasError,
    cleanErrors,
    getError,
  };
}
