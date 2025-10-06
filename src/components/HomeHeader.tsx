import { Heading, HStack, Icon, Text, VStack } from "@gluestack-ui/themed";
import DefaultUserPhoto from "@src/assets/userPhotoDefault.png";
import { useAuth } from "@src/context/AuthContext";
import api from "@src/services/api";
import { LogOut } from "lucide-react-native";
import React from "react";
import { TouchableOpacity } from "react-native";
import UserPhoto from "./UserPhoto";
const HomeHeader: React.FC = () => {
  const { user, signOut } = useAuth();
  async function handleSingOut() {
    await signOut();
  }

  return (
    <HStack
      bgColor="$gray600"
      pt="$16"
      pb="$5"
      px="$8"
      alignItems="center"
      gap="$4"
    >
      <UserPhoto
        source={
          user.avatar
            ? { uri: `${api.defaults.baseURL}/users/image/${user.avatar}` }
            : DefaultUserPhoto
        }
        alt="user image"
        w="$16"
        h="$16"
      />
      <VStack flex={1}>
        <Text color="$gray100" fontSize="$sm">
          Olá,
        </Text>
        <Heading color="$gray100" fontSize="$md">
          {user.name}
        </Heading>
      </VStack>
      <TouchableOpacity onPress={handleSingOut}>
        <Icon as={LogOut} color="$gray200" size="xl" />
      </TouchableOpacity>
    </HStack>
  );
};

export default HomeHeader;
