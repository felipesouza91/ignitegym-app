import { UserDTO } from "@src/dtos/UserDto";
import * as SecureStore from "expo-secure-store";
import { USER_STORAGE } from "./storageConfig";

export async function storageUserSave(user: UserDTO) {
  await SecureStore.setItemAsync(USER_STORAGE, JSON.stringify(user));
}

export async function storageUseGet(): Promise<UserDTO | null> {
  const data = await SecureStore.getItemAsync(USER_STORAGE);

  if (data !== null) {
    return JSON.parse(data) as UserDTO;
  }
  return null;
}

export async function storageUserDelete() {
  await SecureStore.deleteItemAsync(USER_STORAGE);
}
