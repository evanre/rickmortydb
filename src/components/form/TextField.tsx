import * as _ from 'lodash-es';
import {
  useState,
  useEffect,
  useMemo,
  forwardRef,
  type ReactNode,
  type ComponentProps,
  type ComponentPropsWithoutRef,
} from 'react';

import { useFieldContext } from '@/components/form';
import { Input, Label } from '@/components/ui';
import { cn } from '@/lib/utils';

import { FieldErrors } from './FieldErrors';

type BaseInputProps = Omit<
  ComponentPropsWithoutRef<typeof Input>,
  'id' | 'name' | 'value' | 'onChange' | 'onBlur'
>;

interface TextFieldProps extends BaseInputProps {
  label?: ReactNode;
  labelProps?: ComponentProps<typeof Label>;
  wrapperProps?: ComponentProps<'div'>;
  startAdornment?: ReactNode;
  endAdornment?: ReactNode;
  debounceMs?: number;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  (
    {
      label,
      labelProps,
      wrapperProps: { className: wrapperCn, ...wrapperProps } = {},
      startAdornment,
      endAdornment,
      debounceMs = 0,
      ...inputProps
    },
    ref,
  ) => {
    const { state, name, handleChange, handleBlur } = useFieldContext<string>();
    const [value, setValue] = useState<string>(state.value);

    const debounce = useMemo(
      () =>
        _.debounce((newValue: string) => {
          handleChange(newValue);
        }, debounceMs),
      [debounceMs, handleChange],
    );

    useEffect(() => {
      debounce(value);
      return () => {
        debounce.cancel();
      };
    }, [value, debounce]);

    return (
      <div className={cn('space-y-1', wrapperCn)} {...wrapperProps}>
        {label && (
          <Label htmlFor={name} {...labelProps}>
            {label}
          </Label>
        )}
        {startAdornment && startAdornment}
        <Input
          ref={ref}
          id={name}
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
          }}
          onBlur={handleBlur}
          {...inputProps}
        />
        {endAdornment && endAdornment}
        <FieldErrors meta={state.meta} />
      </div>
    );
  },
);

TextField.displayName = 'TextField';
