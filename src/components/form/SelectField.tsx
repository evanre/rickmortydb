import { forwardRef, type Ref, type ReactNode, type ComponentPropsWithoutRef } from 'react';

import { useFieldContext } from '@/components/form';
import { Label } from '@/components/ui';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

import { FieldErrors } from './FieldErrors';

type Primitive = string | number;

type SelectOption<T = Primitive> = T | { label: string; value: T };

type TriggerProps = Omit<ComponentPropsWithoutRef<typeof SelectTrigger>, 'id' | 'ref' | 'onBlur'>;

const ANY_VALUE = '__ANY__';

const normalizeOptions = <T extends Primitive>(options: SelectOption<T>[]) => {
  return options.map((o) =>
    typeof o === 'object' && 'value' in o ? o : { label: String(o), value: o },
  ) satisfies { label: string; value: T }[];
};

const inferMappers = <T extends Primitive>(opts: { value: T }[], hasAnyValue: boolean) => {
  const first = opts[0]?.value;
  const isNumber = typeof first === 'number';
  const toUI = (v: T | string) => {
    const anyValue = hasAnyValue ? ANY_VALUE : '';
    return v === '' ? anyValue : String(v);
  };
  const fromUI = (ui: string): T | string => {
    if (ui === ANY_VALUE) return '';
    if (isNumber) {
      const n = Number(ui);
      return Number.isNaN(n) ? '' : (n as T);
    }
    return ui as T;
  };
  return { toUI, fromUI };
};

interface SelectFieldProps<T extends Primitive> extends TriggerProps {
  label?: ReactNode;
  labelProps?: ComponentPropsWithoutRef<typeof Label>;
  wrapperProps?: ComponentPropsWithoutRef<'div'>;
  startAdornment?: ReactNode;
  endAdornment?: ReactNode;
  anyOptionLabel?: string;
  options: SelectOption<T>[];
  placeholder?: string;
}
export const SelectField = forwardRef(
  <T extends Primitive>(
    {
      label,
      labelProps,
      wrapperProps: { className: wrapperCn, ...wrapperProps } = {},
      startAdornment,
      endAdornment,
      anyOptionLabel,
      options,
      placeholder,
      ...selectProps
    }: SelectFieldProps<T>,
    ref: Ref<HTMLButtonElement>,
  ) => {
    const field = useFieldContext<T | string>();

    if (options.length === 0) {
      throw new Error('SelectField requires at least one option');
    }

    const normalizedOptions = normalizeOptions(options);
    const { toUI, fromUI } = inferMappers(normalizedOptions, !!anyOptionLabel);

    return (
      <div className={cn('space-y-2', wrapperCn)} {...wrapperProps}>
        {label && (
          <Label htmlFor={field.name} {...labelProps}>
            {label}
          </Label>
        )}
        {startAdornment && startAdornment}
        <div>
          <Select
            value={toUI(field.state.value)}
            onValueChange={(value) => {
              const next = fromUI(value);
              field.handleChange(next);
            }}
            onOpenChange={(open) => {
              if (!open) field.handleBlur();
            }}
          >
            <SelectTrigger {...selectProps} ref={ref} id={field.name}>
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
              {anyOptionLabel && <SelectItem value={ANY_VALUE}>{anyOptionLabel}</SelectItem>}
              {normalizedOptions.map((option) => (
                <SelectItem key={String(option.value)} value={String(option.value)}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {endAdornment && endAdornment}
        <FieldErrors meta={field.state.meta} />
      </div>
    );
  },
);

SelectField.displayName = 'SelectField';
