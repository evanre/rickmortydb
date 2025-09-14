import { type FC } from 'react';

import { useFieldContext } from '@/components/form';
import { Checkbox, Label } from '@/components/ui';

import { FieldErrors } from './FieldErrors';

interface CheckboxFieldProps {
  label: string;
  description?: string;
}

export const CheckboxField: FC<CheckboxFieldProps> = ({ label, description }) => {
  const field = useFieldContext<boolean>();

  return (
    <div className="space-y-2">
      <div className="flex items-center space-x-2">
        <Checkbox
          id={field.name}
          checked={field.state.value}
          onCheckedChange={(checked) => {
            field.handleChange(checked === true);
          }}
          onBlur={field.handleBlur}
        />
        <div className="grid gap-1.5 leading-none">
          <Label htmlFor={field.name}>{label}</Label>
          {description && <p className="text-muted-foreground text-sm">{description}</p>}
        </div>
      </div>
      <FieldErrors meta={field.state.meta} />
    </div>
  );
};
