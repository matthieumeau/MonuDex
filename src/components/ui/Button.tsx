 import { ReactNode } from 'react';
 import { Pressable, PressableProps, Text } from 'react-native';
 
 type ButtonVariant = 'primary' | 'secondary' | 'outline';
 
 interface ButtonProps extends PressableProps {
   variant?: ButtonVariant;
   children: ReactNode;
 }
 
 const baseStyles = 'px-6 py-3 rounded-xl items-center active:opacity-90';
 
 const variantStyles: Record<ButtonVariant, { container: string; text: string }> =
   {
     primary: {
       container: 'bg-brand dark:bg-brandDark',
       text: 'text-white',
     },
     secondary: {
       container:
         'bg-card border border-brand dark:bg-cardDark dark:border-brandDark',
       text: 'text-brand dark:text-brandDark',
     },
     outline: {
       container:
         'border border-border dark:border-borderDark bg-transparent',
       text: 'text-foreground dark:text-foregroundDark',
     },
   };
 
 export default function Button({
   variant = 'primary',
   children,
   className = '',
   ...props
 }: ButtonProps) {
   const styles = variantStyles[variant];
 
   return (
     <Pressable
       className={`${baseStyles} ${styles.container} ${className}`}
       {...props}
     >
      <Text className={`text-base font-medium font-sans ${styles.text}`}>
         {children}
       </Text>
     </Pressable>
   );
 }
