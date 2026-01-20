type Props = React.ButtonHTMLAttributes<HTMLButtonElement>;

export const Button = ({ children, ...rest }: Props) => (
  <button {...rest}>{children}</button>
);
