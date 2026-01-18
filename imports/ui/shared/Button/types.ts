export type ButtonVariant = 'default' | 'danger';

export type ButtonProps = {
  children: React.ReactNode;
  onClick: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
};
