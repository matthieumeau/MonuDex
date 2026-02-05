 import { ReactNode } from 'react';
 import { View } from 'react-native';
 
 interface CardProps {
   children: ReactNode;
   className?: string;
 }
 
 export default function Card({ children, className = '' }: CardProps) {
   return (
     <View
       className={`bg-card dark:bg-cardDark border border-border dark:border-borderDark rounded-2xl p-6 ${className}`}
     >
       {children}
     </View>
   );
 }
