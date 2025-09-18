import { Center, Heading, Text, useToast, VStack } from "@gluestack-ui/themed";
import Button from "@src/components/Button";
import Input from "@src/components/Input";
import ScreenHeader from "@src/components/ScreenHeader";
import ToastMessage from "@src/components/ToastMessage";
import UserPhoto from "@src/components/UserPhoto";
import * as FileSystem from "expo-file-system";
import * as ImagePicker from "expo-image-picker";
import React, { useState } from "react";
import { ScrollView, TouchableOpacity } from "react-native";
const Profile: React.FC = () => {
  const [userPhoto, setUserPhoto] = useState(
    "https://github.com/felipesouza91.png",
  );

  const toast = useToast();

  async function handleUserPhotoSelect() {
    const data = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
      allowsEditing: true,
    });
    if (data.canceled) {
      return;
    }
    if (data.assets && data.assets[0]) {
      const photoInfo = (await FileSystem.getInfoAsync(data.assets[0].uri)) as {
        size: number;
      };

      if (photoInfo.size / 1024 / 1024 > 5) {
        toast.show({
          placement: "top",
          render: ({ id }) => (
            <ToastMessage
              id={id}
              action="error"
              title="Essa imagem é muito grande. Escolha uma até 5MB"
              onClose={() => toast.close(id)}
            />
          ),
        });
        return;
      }
      setUserPhoto(data.assets[0].uri);
    }
  }

  return (
    <VStack flex={1}>
      <ScreenHeader title="Perfil" />

      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        <Center mt="$6" px="$10" flex={1}>
          <UserPhoto source={userPhoto} alt="user image" size="xl" />
          <TouchableOpacity onPress={handleUserPhotoSelect}>
            <Text
              color="$green500"
              fontFamily="$heading"
              fontSize="$md"
              mt="$2"
              mb="$8"
            >
              Alterar a foto
            </Text>
          </TouchableOpacity>
          <Center w="$full" gap="$4">
            <Input placeholder="Nome" bg="$gray600" />
            <Input value="felipe@gmail.com" bg="$gray600" isReadOnly />
          </Center>
          <Heading
            alignSelf="flex-start"
            fontFamily="$heading"
            fontSize="$md"
            mt="$12"
            mb="$2"
            color="$gray200"
          >
            Alterar Senha
          </Heading>
          <Center w="$full" gap="$4" flex={1}>
            <Input placeholder="Senha antiga" bg="$gray600" secureTextEntry />
            <Input placeholder="Nova Senha" bg="$gray600" secureTextEntry />
            <Input
              placeholder="Confirme a nova Senha"
              bg="$gray600"
              secureTextEntry
            />
            <Button title="Atualizar" mt="auto" />
          </Center>
        </Center>
      </ScrollView>
    </VStack>
  );
};

export default Profile;
