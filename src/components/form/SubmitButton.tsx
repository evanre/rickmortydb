import { useStore } from '@tanstack/react-form';
import { type ReactNode, type ComponentPropsWithoutRef, type FC } from 'react';

import { useFormContext } from '@/components/form';
import { Button } from '@/components/ui/button';

type BaseButtonProps = Omit<ComponentPropsWithoutRef<typeof Button>, 'type' | 'disabled'>;

interface SubmitButtonProps extends BaseButtonProps {
  children: ReactNode;
}

export const SubmitButton: FC<SubmitButtonProps> = ({ children, ...buttonProps }) => {
  const form = useFormContext();

  const [isSubmitting, canSubmit] = useStore(form.store, (state) => [
    state.isSubmitting,
    state.canSubmit,
  ]);

  return (
    <Button type="submit" disabled={isSubmitting || !canSubmit} {...buttonProps}>
      {children}
    </Button>
  );
};
