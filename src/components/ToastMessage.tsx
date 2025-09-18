import {
  HStack,
  Icon,
  Pressable,
  Toast,
  ToastDescription,
  ToastTitle,
  VStack,
} from "@gluestack-ui/themed";
import { X } from "lucide-react-native";
import React from "react";

type ToastMessageProps = {
  id: string;
  title: string;
  description?: string;
  action?: "error" | "success";
  onClose: () => void;
};

const ToastMessage: React.FC<ToastMessageProps> = ({
  id,
  onClose,
  title,
  action,
  description,
}) => {
  return (
    <Toast
      nativeID={`toast-${id}`}
      action={action}
      bgColor={action === "success" ? "$green500" : "$red500"}
      mt="$10"
    >
      <HStack space="xs" w="$full" justifyContent="flex-start">
        <VStack flex={1}>
          <ToastTitle color="$white" fontFamily="$heading">
            {title}
          </ToastTitle>
          {description && (
            <ToastDescription color="$white" fontFamily="$body">
              {description}
            </ToastDescription>
          )}
        </VStack>

        <Pressable alignSelf="flex-start" onPress={onClose}>
          <Icon as={X} color="$coolGray50" size="md" />
        </Pressable>
      </HStack>
    </Toast>
  );
};

export default ToastMessage;
