import { Button } from '../ui/button';

interface CtaButtonProps {
  text: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'secondary';
  fullWidth?: boolean;
}

export function CtaButton({ text, size = 'md', variant = 'primary', fullWidth = false }: CtaButtonProps) {
  const scrollToSection = () => {
    document.getElementById('iscrizione')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Mobile-first sizing
  const getButtonClasses = () => {
    const baseClasses = "rounded-lg border-0 font-medium transition-all duration-200";
    const widthClasses = fullWidth ? "w-full" : "w-full sm:w-auto";
    
    const sizeClasses = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-base",
      lg: "px-8 py-4 text-base lg:text-lg"
    };
    
    const variantClasses = {
      primary: "bg-primary hover:bg-primary-600 text-primary-foreground shadow-lg hover:shadow-xl",
      secondary: "bg-secondary hover:bg-secondary-600 text-secondary-foreground border border-border"
    };
    
    return `${baseClasses} ${widthClasses} ${sizeClasses[size]} ${variantClasses[variant]}`;
  };

  // Mobile-first minimum height
  const getMinHeight = () => {
    switch (size) {
      case 'sm': return '40px';
      case 'md': return '44px';
      case 'lg': return '48px';
      default: return '44px';
    }
  };

  return (
    <Button 
      onClick={scrollToSection}
      className={getButtonClasses()}
      style={{ minHeight: getMinHeight() }}
    >
      {text}
    </Button>
  );
}