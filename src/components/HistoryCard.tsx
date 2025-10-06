import { Heading, HStack, Text, VStack } from "@gluestack-ui/themed";
import { HistoryDTO } from "@src/dtos/HistoryDTO";
import React from "react";

type HistoryCardProps = {
  data: HistoryDTO;
};

const HistoryCard: React.FC<HistoryCardProps> = ({ data }) => {
  return (
    <HStack
      w="$full"
      px="$5"
      py="$4"
      mb="$3"
      bg="$gray600"
      rounded="$md"
      alignItems="center"
      justifyContent="space-between"
    >
      <VStack mr="$5" flex={1}>
        <Heading
          color="$white"
          fontSize="$md"
          textTransform="capitalize"
          numberOfLines={1}
        >
          {data.group}
        </Heading>
        <Text color="$gray100" fontSize="$lg" numberOfLines={1}>
          {data.name}
        </Text>
      </VStack>
      <Text color="$gray300" fontSize="$md">
        {Intl.DateTimeFormat("pt-BR", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "UTC",
        }).format(new Date(data.createdAt))}
      </Text>
    </HStack>
  );
};

export default HistoryCard;
