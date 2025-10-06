import {
  Heading,
  HStack,
  Icon,
  Image,
  Text,
  VStack,
} from "@gluestack-ui/themed";
import { ExerciseDTO } from "@src/dtos/ExerciseDTO";
import api from "@src/services/api";
import { ChevronRight } from "lucide-react-native";
import React from "react";
import { TouchableOpacity, TouchableOpacityProps } from "react-native";

type ExerciseCardProps = TouchableOpacityProps & {
  data: ExerciseDTO;
};

const ExerciseCard: React.FC<ExerciseCardProps> = ({ data, ...rest }) => {
  return (
    <TouchableOpacity {...rest}>
      <HStack
        bg="$gray500"
        alignItems="center"
        p="$2"
        pr="$4"
        rounded="$md"
        mb="$3"
      >
        <Image
          source={`${api.defaults.baseURL}/exercises/thumb/${data.thumb}`}
          alt="imagem do exercicio"
          w="$16"
          h="$16"
          rounded="$md"
          mr="$4"
          resizeMode="cover"
        />

        <VStack flex={1}>
          <Heading fontSize="$lg" color="$white" fontFamily="$heading">
            {data.name}
          </Heading>
          <Text fontSize="$sm" color="$gray200" mt="$1" numberOfLines={2}>
            {data.series} series x {data.repetitions} repetições
          </Text>
        </VStack>
        <Icon as={ChevronRight} color="$gray300" />
      </HStack>
    </TouchableOpacity>
  );
};

export default ExerciseCard;
