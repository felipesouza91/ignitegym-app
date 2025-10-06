import {
  Center,
  Heading,
  Image,
  ScrollView,
  Text,
  useToast,
  VStack,
} from "@gluestack-ui/themed";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigation } from "@react-navigation/native";
import BackgroundImg from "@src/assets/background.png";
import Logo from "@src/assets/logo.svg";
import Button from "@src/components/Button";
import Input from "@src/components/Input";
import ToastMessage from "@src/components/ToastMessage";
import { useAuth } from "@src/context/AuthContext";
import { AuthNavigationRoutesProps } from "@src/routes/auth.routes";
import api from "@src/services/api";
import { AppError } from "@src/utils/AppError";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import * as yup from "yup";

const formSchema = yup.object({
  name: yup.string().required("Nome é obrigatório."),
  email: yup
    .string()
    .email("Deve ser um e-mail valido.")
    .required("Email é obrigatório."),
  password: yup
    .string()
    .min(6, "A Senha deve ter no minimo 6 caracteres.")
    .required("Senha é obrigatório."),
  passwordConfirm: yup
    .string()
    .required("Confirmação de Senha Confirmação de Senha")
    .min(6, "A senha deve ter no minimo 6 caracteres.")
    .oneOf(
      [yup.ref("password"), ""],
      "Confirmação de Senha deve ser é igual a Senha.",
    ),
});

type FormDataProps = yup.InferType<typeof formSchema>;

const SignUp: React.FC = () => {
  const { signIn } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const navigator = useNavigation<AuthNavigationRoutesProps>();
  const toast = useToast();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormDataProps>({
    resolver: yupResolver(formSchema),
  });

  function handleGoBack() {
    navigator.goBack();
  }

  async function handleCreateUser({ name, email, password }: FormDataProps) {
    try {
      setIsLoading(true);
      await api.post("/auth/create", {
        name,
        email,
        password,
      });
      await signIn(email, password);
    } catch (error) {
      setIsLoading(false);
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
      setIsLoading(false);
    }
  }

  return (
    <ScrollView
      contentContainerStyle={{ flexGrow: 1 }}
      automaticallyAdjustKeyboardInsets
      showsVerticalScrollIndicator={false}
    >
      <VStack flex={1}>
        <Image
          source={BackgroundImg}
          alt="Pessoas treinado"
          w="$full"
          h={624}
          defaultSource={BackgroundImg}
          position="absolute"
        />
        <VStack flex={1} px="$10" pb="$16">
          <Center my="$24">
            <Logo />
            <Text color="$gray100" fontSize="$sm">
              Treine sua mente e o seu corpo.
            </Text>
          </Center>

          <Center gap="$2">
            <Heading color="$gray100">Crie sua conta</Heading>
            <Controller
              control={control}
              name="name"
              render={({ field: { value, onChange } }) => (
                <Input
                  placeholder="Nome"
                  value={value}
                  onChangeText={onChange}
                  errorMessage={errors.name?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="email"
              render={({ field: { value, onChange } }) => (
                <Input
                  placeholder="Email"
                  keyboardType="email-address"
                  value={value}
                  onChangeText={onChange}
                  errorMessage={errors.email?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="password"
              render={({ field: { value, onChange } }) => (
                <Input
                  placeholder="Senha"
                  secureTextEntry
                  value={value}
                  onChangeText={onChange}
                  errorMessage={errors.password?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="passwordConfirm"
              render={({ field: { value, onChange } }) => (
                <Input
                  placeholder="Confirmar senha"
                  secureTextEntry
                  value={value}
                  onChangeText={onChange}
                  onSubmitEditing={handleSubmit(handleCreateUser)}
                  errorMessage={errors.passwordConfirm?.message}
                />
              )}
            />

            <Button
              title="Criar e acessar"
              onPress={handleSubmit(handleCreateUser)}
              disabled={isLoading}
              isLoading={isLoading}
            />
          </Center>

          <Center flex={1} mt="$12" justifyContent="flex-end">
            <Button
              title="Voltar para o login"
              variant="outline"
              onPress={handleGoBack}
            />
          </Center>
        </VStack>
      </VStack>
    </ScrollView>
  );
};

export default SignUp;
