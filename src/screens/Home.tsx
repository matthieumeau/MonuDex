import { useState } from 'react';
import { Platform, Text, View } from 'react-native';
import Layout from '../components/layout/Layout';
import PhotoButton from '../components/PhotoButton';
import MDCameraAuthorizationPopup from '../components/popups/MDCameraAuthorizationPopup';
import { PermissionStatus, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
 
 export default function Home() {
  const [showCameraPopup, setShowCameraPopup] = useState(false);
  const [permission] = useCameraPermissions();

  async function handlePhotoButtonPress() {
    if (Platform.OS === 'web') {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 1,
      });
      if (!result.canceled) {
        console.log(result.assets[0]);
      }
      return;
    }

    if (permission?.status !== PermissionStatus.GRANTED) {
      setShowCameraPopup(true);
      return;
    }

    console.log('Camera autorisée, ouvrir la caméra ici.');
  }

   return (
     <Layout>
       <View className="gap-8 flex-1 items-center justify-center">
        <Text className="text-3xl font-bold font-sans text-foreground dark:text-foregroundDark">
           Bienvenue sur MonuDex
         </Text>
        <PhotoButton
          className="w-48 h-48"
          onPress={handlePhotoButtonPress}
        />
         <Text className="text-2xl font-sans text-foreground dark:text-foregroundDark">
           Photographiez un monument
         </Text>
         <Text className="text-base font-sans text-muted dark:text-mutedDark">
           L'IA reconnaîtra le monument et vous donnera les informations
         </Text>
       </View>

      <MDCameraAuthorizationPopup
        visible={showCameraPopup}
        onClose={() => setShowCameraPopup(false)}
        onGranted={() => setShowCameraPopup(false)}
      />
    </Layout>
   );
 }
