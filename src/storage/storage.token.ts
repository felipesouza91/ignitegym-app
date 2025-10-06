import * as SecureStore from "expo-secure-store";
import { TOKEN_STORAGE } from "./storageConfig";

type TokenData = {
  token: string;
  refreshToken: string;
};

export async function storageSaveToken(token: string, refreshToken: string) {
  await SecureStore.setItemAsync(
    TOKEN_STORAGE,
    JSON.stringify({ token, refreshToken }),
  );
}

export async function storageGetToken(): Promise<TokenData> {
  const data = await SecureStore.getItemAsync(TOKEN_STORAGE);
  return JSON.parse(data || "{}");
}

export async function storageDeleteToken() {
  await SecureStore.deleteItemAsync(TOKEN_STORAGE);
}
