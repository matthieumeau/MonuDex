import { useEffect } from 'react';
import { Linking, Modal, Pressable, Text, View } from 'react-native';
import { PermissionStatus, useCameraPermissions } from 'expo-camera';

interface MDCameraAuthorizationPopupProps {
  visible: boolean;
  onClose: () => void;
  onGranted?: () => void;
}

export default function MDCameraAuthorizationPopup({
  visible,
  onClose,
  onGranted,
}: MDCameraAuthorizationPopupProps) {
  const [permission, requestPermission] = useCameraPermissions();

  useEffect(() => {
    if (visible && permission?.granted) {
      onGranted?.();
      onClose();
    }
  }, [visible, permission?.granted, onClose, onGranted]);

  const handleAuthorize = async () => {
    await requestPermission();
  };

  const handleOpenSettings = () => {
    Linking.openSettings();
  };

  const canAskAgain = permission?.canAskAgain ?? true;
  const isDenied = permission?.status === PermissionStatus.DENIED;

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View className="flex-1 items-center justify-center bg-black/50 px-6">
        <View className="w-full max-w-sm rounded-2xl bg-surface dark:bg-surfaceDark p-6">
          <Text className="text-xl font-semibold text-foreground dark:text-foregroundDark">
            Autorisation caméra
          </Text>
          <Text className="mt-2 text-base text-muted dark:text-mutedDark">
            Nous avons besoin de l'accès à la caméra pour scanner un monument.
          </Text>

          <View className="mt-6 gap-3">
            {!isDenied || canAskAgain ? (
              <Pressable
                className="rounded-xl bg-brand dark:bg-brandDark px-4 py-3"
                onPress={handleAuthorize}
              >
                <Text className="text-center text-base font-semibold text-white">
                  Autoriser
                </Text>
              </Pressable>
            ) : (
              <Pressable
                className="rounded-xl bg-brand dark:bg-brandDark px-4 py-3"
                onPress={handleOpenSettings}
              >
                <Text className="text-center text-base font-semibold text-white">
                  Ouvrir les réglages
                </Text>
              </Pressable>
            )}

            <Pressable
              className="rounded-xl border border-border dark:border-borderDark px-4 py-3"
              onPress={onClose}
            >
              <Text className="text-center text-base font-semibold text-foreground dark:text-foregroundDark">
                Plus tard
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}