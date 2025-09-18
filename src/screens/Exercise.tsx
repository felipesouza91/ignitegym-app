import {
  Box,
  Heading,
  HStack,
  Icon,
  Image,
  ScrollView,
  Text,
  VStack,
} from "@gluestack-ui/themed";
import { useNavigation, useRoute } from "@react-navigation/native";
import BodyIcon from "@src/assets/body.svg";
import RepetitionIcon from "@src/assets/repetitions.svg";
import SeriesIcon from "@src/assets/series.svg";
import Button from "@src/components/Button";
import { AppNavigationRoutesProps } from "@src/routes/app.routes";
import { ArrowLeft } from "lucide-react-native";
import React from "react";
import { TouchableOpacity } from "react-native";

const Exercise: React.FC = () => {
  const navigation = useNavigation<AppNavigationRoutesProps>();
  const { params } = useRoute();
  function handleGoBack() {
    navigation.goBack();
  }

  return (
    <VStack flex={1}>
      <VStack px="$8" bg="$gray600" pt="$12">
        <TouchableOpacity onPress={handleGoBack}>
          <Icon as={ArrowLeft} color="$green500" size="xl" />
        </TouchableOpacity>
        <HStack
          justifyContent="space-between"
          mt="$4"
          mb="$8"
          alignItems="center"
        >
          <Heading
            color="$gray100"
            fontFamily="$heading"
            fontSize="$lg"
            flexShrink={1}
          >
            Remada
          </Heading>
          <HStack alignItems="center" gap="$2">
            <BodyIcon />
            <Text color="$gray200" ml="$1" textTransform="capitalize">
              Costas
            </Text>
          </HStack>
        </HStack>
      </VStack>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 62 }}
      >
        <VStack p="$8">
          <Image
            source="https://i.pinimg.com/originals/f5/4c/a8/f54ca8ce21eb05de3599312300b75e93.jpg"
            alt="imagem exercicio"
            mb="$3"
            resizeMode="cover"
            rounded="$lg"
            w="$full"
            h="$80"
          />
          <Box bg="$gray600" rounded="$md" pb="$4" px="$4">
            <HStack
              alignContent="center"
              justifyContent="space-around"
              mb="$6"
              mt="$5"
            >
              <HStack>
                <SeriesIcon />
                <Text color="$gray200" ml="$2">
                  3 series
                </Text>
              </HStack>
              <HStack>
                <RepetitionIcon />
                <Text color="$gray200" ml="$2">
                  12 repeticoes
                </Text>
              </HStack>
            </HStack>

            <Button title="Marcar como realizado" />
          </Box>
        </VStack>
      </ScrollView>
    </VStack>
  );
};

export default Exercise;
