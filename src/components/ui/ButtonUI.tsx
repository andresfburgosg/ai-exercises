import { cn } from "@/lib/utils";
import { buttonVariants } from "@/lib/variantsStyles";
import { ButtonUIProps } from "@/types/ui";

const ButtonUI: React.FC<ButtonUIProps> = ({
  className,
  variant = "default",
  size = "md",
  iconButton = false,
  children,
  ...props
}) => {
  return (
    <button
      className={cn(buttonVariants({ variant, size, iconButton }), className)}
      {...props}
    >
      {children}
    </button>
  );
};

export default ButtonUI;
