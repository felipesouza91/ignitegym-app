import { DefaultTheme, NavigationContainer } from "@react-navigation/native";
import Loading from "@src/components/Loading";
import { useAuth } from "@src/context/AuthContext";
import React from "react";
import { gluestackUIConfig } from "../../config/gluestack-ui.config";
import AppRouter from "./app.routes";
import AuthRoutes from "./auth.routes";

const Routes: React.FC = () => {
  const { user, isUserLoading } = useAuth();
  const theme = DefaultTheme;

  theme.colors.background = gluestackUIConfig.tokens.colors.gray700;

  if (isUserLoading) {
    return <Loading />;
  }

  return (
    <NavigationContainer theme={theme}>
      {user.id ? <AppRouter /> : <AuthRoutes />}
    </NavigationContainer>
  );
};

export default Routes;
