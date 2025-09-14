import {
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
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  (
    {
      label,
      labelProps,
      wrapperProps: { className: wrapperCn, ...wrapperProps } = {},
      startAdornment,
      endAdornment,
      ...inputProps
    },
    ref,
  ) => {
    const field = useFieldContext<string>();

    return (
      <div className={cn('space-y-1', wrapperCn)} {...wrapperProps}>
        {label && (
          <Label htmlFor={field.name} {...labelProps}>
            {label}
          </Label>
        )}
        {startAdornment && startAdornment}
        <Input
          ref={ref}
          id={field.name}
          value={field.state.value}
          onChange={(e) => {
            field.handleChange(e.target.value);
          }}
          onBlur={field.handleBlur}
          {...inputProps}
        />
        {endAdornment && endAdornment}
        <FieldErrors meta={field.state.meta} />
      </div>
    );
  },
);

TextField.displayName = 'TextField';
