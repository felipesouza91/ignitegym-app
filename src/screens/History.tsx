import { Heading, SectionList, Text, VStack } from "@gluestack-ui/themed";
import HistoryCard from "@src/components/HistoryCard";
import ScreenHeader from "@src/components/ScreenHeader";
import React, { useState } from "react";

const History: React.FC = () => {
  const [historys, setHistorys] = useState([
    { title: "30.08.2025", data: ["Puxada Fontal", "Remada"] },
    { title: "31.08.2025", data: ["Remada lateral"] },
  ]);

  return (
    <VStack>
      <ScreenHeader title="Historico" />

      <SectionList
        px="$8"
        sections={historys}
        keyExtractor={(item) => item}
        renderItem={() => <HistoryCard />}
        renderSectionHeader={({ section }) => (
          <Heading
            color="$gray200"
            fontSize="$md"
            mt="$10"
            mb="$3"
            fontFamily="$heading"
          >
            {section.title}
          </Heading>
        )}
        contentContainerStyle={
          historys.length === 0 && { flex: 1, justifyContent: "center" }
        }
        ListEmptyComponent={() => (
          <Text color="$gray100" textAlign="center">
            Não há exercícios registrados ainda. {"\n"} Vamos fazer exercícios
            hoje?
          </Text>
        )}
        showsVerticalScrollIndicator={false}
      />
    </VStack>
  );
};

export default History;
