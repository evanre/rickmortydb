import { createFormHook, createFormHookContexts } from '@tanstack/react-form';

import { CheckboxField } from './CheckboxField';
import { SelectField } from './SelectField';
import { SubmitButton } from './SubmitButton';
import { TextField } from './TextField';

export const { fieldContext, useFieldContext, formContext, useFormContext } =
  createFormHookContexts();

export const { useAppForm } = createFormHook({
  fieldComponents: {
    TextField,
    CheckboxField,
    SelectField,
  },
  formComponents: {
    SubmitButton,
  },
  fieldContext,
  formContext,
});
/*

export const useFormAutoSubmit = <TValues>(
  watchKeys?: readonly (keyof TValues)[],
  watchKeysDebounced?: readonly (keyof TValues)[],
  debounceMs = 1000,
) => {
  const form = useFormContext();
  const watch = useStore(form.store, (state) => state.values);

  const debouncedSubmit = useMemo(
    () => debounce(() => form.handleSubmit(), debounceMs),
    [form, debounceMs],
  );

  console.log('evre 1', { form, watch, watchKeys, watchKeysDebounced });

  useEffect(() => {
    void debouncedSubmit();

    return () => {
      debouncedSubmit.cancel();
    };
  }, [debouncedSubmit, watch]);
};
*/
