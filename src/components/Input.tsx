import {
  FormControl,
  FormControlError,
  FormControlErrorText,
  Input as GluestackInput,
  InputField,
} from "@gluestack-ui/themed";
import React, { ComponentProps } from "react";

type InputProps = ComponentProps<typeof InputField> & {
  isReadOnly?: boolean;
  errorMessage?: string | null;
  isInvalid?: boolean;
};

const Input: React.FC<InputProps> = ({
  isReadOnly = false,
  errorMessage = null,
  isInvalid = false,
  ...rest
}) => {
  const invalid = !!errorMessage || isInvalid;
  return (
    <FormControl mb="$4" isInvalid={invalid} w="$full">
      <GluestackInput
        isInvalid={isInvalid}
        h="$14"
        borderWidth="$0"
        borderRadius="$md"
        $focus={{
          borderWidth: 1,
          borderColor: invalid ? "$red500" : "$green500",
        }}
        isReadOnly={isReadOnly}
        opacity={isReadOnly ? 0.4 : 1}
        $invalid={{ borderWidth: 1, borderColor: "$red500" }}
      >
        <InputField
          px="$4"
          bg="$gray700"
          color="$white"
          fontFamily="$body"
          placeholder="$gray300"
          {...rest}
        />
      </GluestackInput>
      {errorMessage && (
        <FormControlError>
          <FormControlErrorText color="$red500">
            {errorMessage}
          </FormControlErrorText>
        </FormControlError>
      )}
    </FormControl>
  );
};

export default Input;
