import { Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface PhotoButtonProps {
  className?: string;
  onPress?: () => void;
}

export default function PhotoButton({ className, onPress }: PhotoButtonProps) {
  return (
    <Pressable
      className={`bg-brand dark:bg-brandDark rounded-full p-2 items-center justify-center ${className}`}
      onPress={onPress}
    >
      <Ionicons name="camera" color="white" size={48} />
    </Pressable>
  );
}