import {
  Heading,
  SectionList,
  Text,
  useToast,
  VStack,
} from "@gluestack-ui/themed";
import { useFocusEffect } from "@react-navigation/native";
import HistoryCard from "@src/components/HistoryCard";
import Loading from "@src/components/Loading";
import ScreenHeader from "@src/components/ScreenHeader";
import ToastMessage from "@src/components/ToastMessage";
import {
  HistoryGroupByDayDTO,
  ListHistoryResponse,
} from "@src/dtos/HistoryDTO";
import api from "@src/services/api";
import { AppError } from "@src/utils/AppError";
import React, { useCallback, useState } from "react";

const History: React.FC = () => {
  const toast = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [histories, setHistories] = useState<HistoryGroupByDayDTO[]>([]);

  async function loadData() {
    try {
      setIsLoading(true);
      const response = await api.get<ListHistoryResponse[]>("/histories");
      const data = response.data.map((item) => {
        return {
          title: item.title,
          data: item.exercises,
        };
      });

      setHistories(
        data.sort((a, b) => {
          return a.title < b.title ? 1 : -1;
        }),
      );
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
      console.log(histories.length);
      setIsLoading(false);
    }
  }

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, []),
  );

  return (
    <VStack flex={1}>
      <ScreenHeader title="Historico" />
      {isLoading ? (
        <Loading />
      ) : (
        <SectionList
          px="$8"
          sections={histories}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <HistoryCard data={item} />}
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
            histories.length === 0 && { flex: 1, justifyContent: "center" }
          }
          ListEmptyComponent={() => (
            <Text color="$gray100" textAlign="center">
              Não há exercícios registrados ainda. {"\n"} Vamos fazer exercícios
              hoje?
            </Text>
          )}
          showsVerticalScrollIndicator={false}
        />
      )}
    </VStack>
  );
};

export default History;
