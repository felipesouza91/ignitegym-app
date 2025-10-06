import { Center, Heading, Text, useToast, VStack } from "@gluestack-ui/themed";
import { yupResolver } from "@hookform/resolvers/yup";
import DefaultUserPhoto from "@src/assets/userPhotoDefault.png";
import Button from "@src/components/Button";
import Input from "@src/components/Input";
import ScreenHeader from "@src/components/ScreenHeader";
import ToastMessage from "@src/components/ToastMessage";
import UserPhoto from "@src/components/UserPhoto";
import { useAuth } from "@src/context/AuthContext";
import api from "@src/services/api";
import { AppError } from "@src/utils/AppError";
import * as FileSystem from "expo-file-system";
import * as ImagePicker from "expo-image-picker";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { ScrollView, TouchableOpacity } from "react-native";
import * as yup from "yup";

const formSchema = yup.object({
  name: yup.string().required(),
  password: yup
    .string()
    .nullable()
    .transform((value) => (!!value ? value : null)),
  newPassword: yup
    .string()
    .optional()
    .min(6, "A Senha deve ter no minimo 6 caracteres.")
    .nullable()
    .transform((value) => (!!value ? value : null))
    .when("password", {
      is: (value: any) => value,
      then: (schema) =>
        schema.nullable().required("Confirmação de Senha é obrigatória."),
    }),
  newPasswordConfirm: yup
    .string()
    .optional()
    .min(6, "A senha deve ter no minimo 6 caracteres.")
    .nullable()
    .transform((value) => (!!value ? value : null))
    .oneOf(
      [yup.ref("newPassword"), ""],
      "Confirmação de Senha deve ser é igual a Senha.",
    )
    .when("newPassword", {
      is: (value: any) => value,
      then: (schema) =>
        schema
          .nullable()
          .required("Confirmação de Senha é obrigatória.")
          .transform((value) => (!!value ? value : null)),
    }),
});

type FormDataProps = yup.InferType<typeof formSchema>;

const Profile: React.FC = () => {
  const [isUpdating, setUpdating] = useState(true);
  const { user, updateUseProfile } = useAuth();
  const [userPhoto, setUserPhoto] = useState(
    `${api.defaults.baseURL}/users/image/${user.avatar}`,
  );

  const toast = useToast();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormDataProps>({
    resolver: yupResolver(formSchema),
    defaultValues: {
      name: user.name,
      newPassword: undefined,
      password: undefined,
      newPasswordConfirm: undefined,
    },
  });

  async function handleUpdateProfile(data: FormDataProps) {
    try {
      setUpdating(true);
      console.log(data);
      const response = await api.put("/users", {
        name: data.name,
        oldPassword: data.password,
        newPassword: data.newPassword,
      });
      await updateUseProfile({
        id: user.id,
        email: user.email,
        name: data.name,
      });
      toast.show({
        placement: "top",
        render: ({ id }) => (
          <ToastMessage
            id={id}
            action="success"
            title="Perfil atualizado com sucesso!"
            onClose={() => toast.close(id)}
          />
        ),
      });
    } catch (error) {
      setUpdating(false);
      const isAppError = error instanceof AppError;

      toast.show({
        placement: "top",
        render: ({ id }) => (
          <ToastMessage
            id={id}
            action="error"
            title={
              isAppError
                ? error.message
                : "Não foi possível criar a conta, tente novamente mais tarde"
            }
            onClose={() => toast.close(id)}
          />
        ),
      });
    } finally {
      setUpdating(false);
    }
  }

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
      try {
        console.log("Enviando foto");
        const uploadREquest = FileSystem.createUploadTask(
          api.defaults.baseURL + "/users/avatar",
          data.assets[0].uri,
          {
            headers: {
              Authorization: api.defaults.headers.common
                .Authorization! as string,
            },
          },
        );
        await uploadREquest.uploadAsync();
        const updatedUser = user;
        updatedUser.avatar = `${user.id}.png`;

        updateUseProfile(updatedUser);
        console.log("foto enviada");
      } catch (error) {
        console.log(error);
      }
      setUserPhoto(data.assets[0].uri);
    }
  }

  return (
    <VStack flex={1}>
      <ScreenHeader title="Perfil" />

      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        <Center mt="$6" px="$10" flex={1}>
          <UserPhoto
            source={userPhoto ? { uri: userPhoto } : DefaultUserPhoto}
            alt="user image"
            size="xl"
          />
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
            <Controller
              control={control}
              name="name"
              render={({ field: { value, onChange } }) => (
                <Input
                  placeholder="Nome"
                  bg="$gray600"
                  value={value}
                  onChangeText={onChange}
                  errorMessage={errors.name?.message}
                />
              )}
            />
            <Input value={user.email} bg="$gray600" isReadOnly />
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
            <Controller
              control={control}
              name="password"
              render={({ field: { value, onChange } }) => (
                <Input
                  placeholder="Senha antiga"
                  bg="$gray600"
                  value={value!}
                  onChangeText={onChange}
                  errorMessage={errors.password?.message}
                  secureTextEntry
                />
              )}
            />
            <Controller
              control={control}
              name="newPassword"
              render={({ field: { value, onChange } }) => (
                <Input
                  placeholder="Nova Senha"
                  bg="$gray600"
                  value={value!}
                  onChangeText={onChange}
                  errorMessage={errors.newPassword?.message}
                  secureTextEntry
                />
              )}
            />
            <Controller
              control={control}
              name="newPasswordConfirm"
              render={({ field: { value, onChange } }) => (
                <Input
                  placeholder="Confirme a nova Senha"
                  bg="$gray600"
                  value={value!}
                  onChangeText={onChange}
                  errorMessage={errors.newPasswordConfirm?.message}
                  secureTextEntry
                />
              )}
            />

            <Button
              title="Atualizar"
              mt="auto"
              onPress={handleSubmit(handleUpdateProfile)}
            />
          </Center>
        </Center>
      </ScrollView>
    </VStack>
  );
};

export default Profile;
