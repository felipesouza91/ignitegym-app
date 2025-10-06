import { useToast } from "@gluestack-ui/themed";
import ToastMessage from "@src/components/ToastMessage";
import { UserDTO } from "@src/dtos/UserDto";
import api from "@src/services/api";
import {
  storageDeleteToken,
  storageGetToken,
  storageSaveToken,
} from "@src/storage/storage.token";
import {
  storageUseGet,
  storageUserDelete,
  storageUserSave,
} from "@src/storage/storage.user";
import { AppError } from "@src/utils/AppError";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import React from "react";

export type AuthContextDataProps = {
  user: UserDTO;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  isUserLoading: boolean;
  updateUseProfile: (data: UserDTO) => Promise<void>;
};

type AuthContextProviderProps = {
  children: React.ReactNode;
};

const useAuth = (): AuthContextDataProps => {
  const authContext = useContext(AuthContext);
  return authContext;
};

const AuthContext = createContext<AuthContextDataProps>(
  {} as AuthContextDataProps,
);

const AuthContextProvider: React.FC<AuthContextProviderProps> = ({
  children,
}) => {
  const [user, setUser] = useState<UserDTO>({} as UserDTO);
  const [isUserLoading, setIsUserLoading] = useState(true);
  const toast = useToast();

  async function storageUserAndToken(
    user: UserDTO,
    token: string,
    refreshToken: string,
  ) {
    try {
      setIsUserLoading(true);

      api.defaults.headers.common.Authorization = `Bearer ${token}`;
      await storageUserSave({
        id: user.id,
        name: user.name,
        email: user.email,
      });
      await storageSaveToken(token, refreshToken);
      setUser(user);
    } catch (error) {
      throw error;
    } finally {
      setIsUserLoading(false);
    }
  }

  const signOut = useCallback(async () => {
    try {
      setIsUserLoading(true);
      setUser({} as UserDTO);
      await storageUserDelete();
      await storageDeleteToken();
      api.defaults.headers.common.Authorization = ``;
    } catch {
      toast.show({
        placement: "top",
        render: ({ id }) => (
          <ToastMessage
            id={id}
            action="error"
            title="Erro ao realizar o login"
            onClose={() => toast.close(id)}
          />
        ),
      });
    } finally {
      setIsUserLoading(false);
    }
  }, [toast]);

  async function signIn(email: string, password: string) {
    try {
      const result = await api.post("/auth/token", { email, password });
      if (result.data) {
        await storageUserAndToken(
          {
            id: result.data.id,
            name: result.data.name,
            email: result.data.email,
            avatar: result.data.avatar,
          },
          result.data.token,
          result.data.refresh_token,
        );
      }
    } catch (error) {
      const isAppError = error instanceof AppError;
      toast.show({
        placement: "top",
        render: ({ id }) => (
          <ToastMessage
            id={id}
            action="error"
            title={
              isAppError
                ? error.message
                : "Não foi possível criar a conta, tente novamente mais tarde"
            }
            onClose={() => toast.close(id)}
          />
        ),
      });
      return Promise.reject(error);
    } finally {
      setIsUserLoading(false);
    }
  }

  async function loadUserData() {
    try {
      setIsUserLoading(true);

      const data = await storageUseGet();
      const { token } = await storageGetToken();
      api.defaults.headers.common.Authorization = `Bearer ${token}`;
      if (data !== null) {
        setUser(data);
      }
    } catch (error) {
      throw error;
    } finally {
      setIsUserLoading(false);
    }
  }

  async function updateUseProfile(data: UserDTO) {
    try {
      setUser(data);
      await storageUserSave(data);
    } catch (error) {
      throw error;
    }
  }

  useEffect(() => {
    loadUserData();
  }, []);

  useEffect(() => {
    const subscribe = api.registerInterceptTokenManager(signOut);
    return () => subscribe();
  }, [signOut, toast]);

  return (
    <AuthContext.Provider
      value={{ user, signIn, isUserLoading, signOut, updateUseProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext, AuthContextProvider, useAuth };
