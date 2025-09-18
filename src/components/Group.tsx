import { Button, Text } from "@gluestack-ui/themed";
import React, { ComponentProps } from "react";

type GroupProps = ComponentProps<typeof Button> & {
  name: string;
  isActive?: boolean;
};

const Group: React.FC<GroupProps> = ({ name, isActive = false, ...rest }) => {
  return (
    <Button
      minWidth="$24"
      h="$10"
      bg="$gray600"
      rounded="$md"
      justifyContent="center"
      borderColor="$green500"
      borderWidth={isActive ? 1 : 0}
      sx={{
        ":active": {
          borderWidth: 1,
        },
      }}
      mr="$3"
      {...rest}
    >
      <Text
        color={isActive ? "$green500" : "$gray200"}
        textTransform="uppercase"
        fontSize="$xs"
        fontFamily="$heading"
      >
        {name}
      </Text>
    </Button>
  );
};

export default Group;
