import {
  FlatList,
  Heading,
  HStack,
  Text,
  useToast,
  VStack,
} from "@gluestack-ui/themed";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import ExerciseCard from "@src/components/ExerciseCard";
import Group from "@src/components/Group";
import HomeHeader from "@src/components/HomeHeader";
import Loading from "@src/components/Loading";
import ToastMessage from "@src/components/ToastMessage";
import { ExerciseDTO } from "@src/dtos/ExerciseDTO";
import { AppNavigationRoutesProps } from "@src/routes/app.routes";
import api from "@src/services/api";
import { AppError } from "@src/utils/AppError";
import React, { useCallback, useEffect, useState } from "react";

const Home: React.FC = () => {
  const toast = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const navigation = useNavigation<AppNavigationRoutesProps>();
  const [exercices, setExercices] = useState<ExerciseDTO[]>([]);
  const [groups, setGroups] = useState([]);
  const [selectedGroup, setSelectedGroup] = useState("costas");

  useEffect(() => {
    loadGroups();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadExercisesByGroup();
    }, [selectedGroup]),
  );

  async function loadGroups() {
    try {
      setIsLoading(true);
      const response = await api.get("/groups");
      setGroups(response.data.map((item: { group: string }) => item.group));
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

  async function loadExercisesByGroup() {
    try {
      setIsLoading(true);

      const response = await api.get(`/exercises/bygroups/${selectedGroup}`);
      setExercices(response.data);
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

  function handleNavigateToExercises(id: string) {
    navigation.navigate("Exercise", { id });
  }

  return (
    <VStack flex={1}>
      <HomeHeader />

      <FlatList
        horizontal
        my="$8"
        maxHeight="$10"
        minHeight="$10"
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 32,
        }}
        data={groups}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <Group
            name={item}
            isActive={selectedGroup.toLowerCase() === item.toLowerCase()}
            onPress={() => setSelectedGroup(item)}
          />
        )}
      />

      {isLoading ? (
        <Loading />
      ) : (
        <VStack px="$8" flex={1}>
          <HStack justifyContent="space-between" mb="$5" alignItems="center">
            <Heading color="$gray200" fontSize="$md" fontFamily="$heading">
              Exercícios
            </Heading>
            <Text color="$gray200" fontSize="$sm" fontFamily="$body">
              {exercices.length}
            </Text>
          </HStack>

          <FlatList
            data={exercices}
            keyExtractor={(item: ExerciseDTO) => item.id}
            renderItem={({ item }) => (
              <ExerciseCard
                data={item}
                onPress={() => handleNavigateToExercises(item.id)}
              />
            )}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        </VStack>
      )}
    </VStack>
  );
};

export default Home;
