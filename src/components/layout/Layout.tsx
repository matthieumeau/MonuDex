 import { ReactNode } from 'react';
 import { ScrollView, StyleSheet } from 'react-native';
 import { SafeAreaView } from 'react-native-safe-area-context';
 import Header from './Header';
 
 interface LayoutProps {
   children: ReactNode;
 }
 
 export default function Layout({ children }: LayoutProps) {
   return (
     <SafeAreaView className="flex-1 bg-background dark:bg-backgroundDark">
       <Header />
       <ScrollView contentContainerStyle={styles.content}>
         {children}
       </ScrollView>
     </SafeAreaView>
   );
 }
 
 const styles = StyleSheet.create({
   content: {
     paddingHorizontal: 16,
     paddingVertical: 24,
   },
 });
