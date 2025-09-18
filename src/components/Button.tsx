import {
  ButtonSpinner,
  Button as GluestackButton,
  Text,
} from "@gluestack-ui/themed";
import React, { ComponentProps } from "react";

type ButtonProps = ComponentProps<typeof GluestackButton> & {
  title: string;
  isLoading?: boolean;
  variant?: "solid" | "outline";
};

const Button: React.FC<ButtonProps> = ({
  variant = "solid",
  title,
  isLoading = false,
  ...rest
}) => {
  return (
    <GluestackButton
      w="$full"
      h="$14"
      bg={variant === "outline" ? "transparent" : "$green700"}
      borderColor="$green500"
      rounded="$sm"
      borderWidth={variant === "outline" ? "$1" : "$0"}
      $active-bg={variant === "outline" ? "$gray500" : "$green500"}
      {...rest}
    >
      {isLoading ? (
        <ButtonSpinner color="$white" />
      ) : (
        <Text
          color={variant === "outline" ? "$green500" : "$white"}
          fontFamily="$heading"
          fontSize="$sm"
        >
          {title}
        </Text>
      )}
    </GluestackButton>
  );
};

export default Button;
