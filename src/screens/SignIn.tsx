import {
  Center,
  Heading,
  Image,
  ScrollView,
  Text,
  VStack,
} from "@gluestack-ui/themed";
import { useNavigation } from "@react-navigation/native";
import BackgroundImg from "@src/assets/background.png";
import Logo from "@src/assets/logo.svg";
import Button from "@src/components/Button";
import Input from "@src/components/Input";
import { AuthNavigationRoutesProps } from "@src/routes/auth.routes";
import React from "react";

const SignIn: React.FC = () => {
  const navigator = useNavigation<AuthNavigationRoutesProps>();

  function handleNewAccount() {
    navigator.navigate("signup");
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
            <Heading color="$gray100">Acesse a conta</Heading>
            <Input placeholder="Email" keyboardType="email-address" />
            <Input placeholder="Senha" secureTextEntry />
            <Button title="Acessar" />
          </Center>
          <Center flex={1} justifyContent="flex-end" mt="$4">
            <Text color="$gray100" fontSize="$sm" mb="$3" fontFamily="$body">
              Ainda não tem acesso?
            </Text>
            <Button
              title="Criar conta"
              variant="outline"
              onPress={handleNewAccount}
            />
          </Center>
        </VStack>
      </VStack>
    </ScrollView>
  );
};

export default SignIn;
