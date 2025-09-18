import { Image } from "@gluestack-ui/themed";
import React, { ComponentProps } from "react";

type UserPhotoProps = ComponentProps<typeof Image>;

const UserPhoto: React.FC<UserPhotoProps> = ({ ...rest }) => {
  return (
    <Image
      rounded="$full"
      borderWidth="$2"
      borderColor="$gray400"
      backgroundColor="$gray500"
      {...rest}
    />
  );
};

export default UserPhoto;
