import { Center, Heading } from "@gluestack-ui/themed";
import React from "react";

type ScreenHeaderProps = {
  title: string;
};

const ScreenHeader: React.FC<ScreenHeaderProps> = ({ title }) => {
  return (
    <Center bg="$gray600" pb="$6" pt="$16">
      <Heading color="$gray100" fontSize="$xl" fontFamily="$heading">
        {title}
      </Heading>
    </Center>
  );
};

export default ScreenHeader;
