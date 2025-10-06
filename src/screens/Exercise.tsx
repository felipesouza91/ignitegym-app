import {
  Box,
  Heading,
  HStack,
  Icon,
  Image,
  ScrollView,
  Text,
  useToast,
  VStack,
} from "@gluestack-ui/themed";
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from "@react-navigation/native";
import BodyIcon from "@src/assets/body.svg";
import RepetitionIcon from "@src/assets/repetitions.svg";
import SeriesIcon from "@src/assets/series.svg";
import Button from "@src/components/Button";
import Loading from "@src/components/Loading";
import ToastMessage from "@src/components/ToastMessage";
import { ExerciseDTO } from "@src/dtos/ExerciseDTO";
import { AppNavigationRoutesProps } from "@src/routes/app.routes";
import api from "@src/services/api";
import { AppError } from "@src/utils/AppError";
import { ArrowLeft } from "lucide-react-native";
import React, { useCallback, useState } from "react";
import { TouchableOpacity } from "react-native";

type RouterParams = {
  id: string;
};

const Exercise: React.FC = () => {
  const navigation = useNavigation<AppNavigationRoutesProps>();
  const { params } = useRoute();
  const toast = useToast();
  const [exercise, setExercise] = useState<ExerciseDTO>();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaveLoading, setIsSaveLoading] = useState(false);
  function handleGoBack() {
    navigation.goBack();
  }

  async function loadData() {
    try {
      setIsLoading(true);
      const { id } = params as RouterParams;
      const response = await api.get(`/exercises/${id}`);
      setExercise(response.data);
    } catch (error) {
      const isAppError = error instanceof AppError;
      toast.show({
        placement: "top",
        render: ({ id }) => (
          <ToastMessage
            id={id}
            action="error"
            title={isAppError ? error.message : "Erro ao realizar a requisicao"}
            onClose={() => toast.close(id)}
          />
        ),
      });
    } finally {
      setIsLoading(false);
    }
  }

  async function handleRegisterHistory() {
    try {
      setIsSaveLoading(true);
      await api.post(`/histories`, {
        exerciseId: exercise?.id,
      });
      toast.show({
        placement: "top",
        render: ({ id }) => (
          <ToastMessage
            id={id}
            action="success"
            title="Exercicio registrado com sucesso"
            onClose={() => toast.close(id)}
          />
        ),
      });
      navigation.navigate("History");
    } catch (error) {
      const isAppError = error instanceof AppError;
      toast.show({
        placement: "top",
        render: ({ id }) => (
          <ToastMessage
            id={id}
            action="error"
            title={isAppError ? error.message : "Erro ao realizar a requisicao"}
            onClose={() => toast.close(id)}
          />
        ),
      });
    } finally {
      setIsSaveLoading(false);
    }
  }

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [params]),
  );

  if (isLoading || !exercise) {
    return <Loading />;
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
            {exercise.name}
          </Heading>
          <HStack alignItems="center" gap="$2">
            <BodyIcon />
            <Text color="$gray200" ml="$1" textTransform="capitalize">
              {exercise.group}
            </Text>
          </HStack>
        </HStack>
      </VStack>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 62 }}
      >
        <VStack p="$8">
          <Box rounded="$lg" mb={3} overflow="hidden">
            <Image
              source={`${api.defaults.baseURL}/exercises/thumb/${exercise.demo}`}
              alt="imagem exercicio"
              mb="$3"
              resizeMode="cover"
              rounded="$lg"
              w="$full"
              h="$80"
            />
          </Box>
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
                  {exercise.series} series
                </Text>
              </HStack>
              <HStack>
                <RepetitionIcon />
                <Text color="$gray200" ml="$2">
                  {exercise.repetitions} repeticoes
                </Text>
              </HStack>
            </HStack>

            <Button
              title="Marcar como realizado"
              onPress={handleRegisterHistory}
              disabled={isSaveLoading}
              isLoading={isSaveLoading}
            />
          </Box>
        </VStack>
      </ScrollView>
    </VStack>
  );
};

export default Exercise;
