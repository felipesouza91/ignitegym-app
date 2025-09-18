import { FlatList, Heading, HStack, Text, VStack } from "@gluestack-ui/themed";
import { useNavigation } from "@react-navigation/native";
import ExerciseCard from "@src/components/ExerciseCard";
import Group from "@src/components/Group";
import HomeHeader from "@src/components/HomeHeader";
import { AppNavigationRoutesProps } from "@src/routes/app.routes";
import React, { useState } from "react";

const Home: React.FC = () => {
  const navigation = useNavigation<AppNavigationRoutesProps>();
  const [exercices, setExercices] = useState([
    "Puxad frontal",
    "Remada curvada",
    "Remada unilateral",
    "Levantamento terra",
    "3",
    "2",
    "4",
    "5",
    "7",
  ]);
  const [groups, setGroups] = useState([
    "Costas",
    "Bíceps",
    "Trícips",
    "Ombro",
  ]);
  const [selectedGroup, setSelectedGroup] = useState("costas");

  function handleNavigateToExercises() {
    navigation.navigate("Exercise");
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
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <ExerciseCard
              data={item}
              onPress={() => handleNavigateToExercises(item)}
            />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </VStack>
    </VStack>
  );
};

export default Home;
