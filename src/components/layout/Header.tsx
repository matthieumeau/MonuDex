 import { View, Text } from 'react-native';
 
 export default function Header() {
   return (
     <View className="bg-surface dark:bg-surfaceDark border-b border-border dark:border-borderDark px-4 py-4">
      <Text className="text-xl font-bold font-sans text-brand dark:text-brandDark">
         MonuDex
       </Text>
     </View>
   );
 }
