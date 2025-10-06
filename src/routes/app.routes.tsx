import {
  BottomTabNavigationProp,
  createBottomTabNavigator,
} from "@react-navigation/bottom-tabs";
import HistoryIcon from "@src/assets/history.svg";
import HomeIcon from "@src/assets/home.svg";
import ProfileIcon from "@src/assets/profile.svg";
import Exercise from "@src/screens/Exercise";
import History from "@src/screens/History";
import Home from "@src/screens/Home";
import Profile from "@src/screens/Profile";
import React from "react";
import { Platform } from "react-native";
import { gluestackUIConfig } from "../../config/gluestack-ui.config";

type AppRoutesProps = {
  Home: undefined;
  History: undefined;
  Exercise: {
    id: string;
  };
  Profile: undefined;
};

export type AppNavigationRoutesProps = BottomTabNavigationProp<AppRoutesProps>;

const { Navigator, Screen } = createBottomTabNavigator<AppRoutesProps>();

const AppRouter: React.FC = () => {
  const { tokens } = gluestackUIConfig;
  const iconSize = tokens.space["6"];
  return (
    <Navigator
      safeAreaInsets={{ bottom: 0 }}
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: tokens.colors.green500,
        tabBarInactiveTintColor: tokens.colors.gray200,
        tabBarStyle: {
          backgroundColor: tokens.colors.gray600,
          borderTopWidth: 0,
          height: Platform.OS === "android" ? "auto" : 96,
          paddingBottom: tokens.space[10],
          paddingTop: tokens.space[6],
        },
      }}
    >
      <Screen
        component={Home}
        name="Home"
        options={{
          tabBarIcon: ({ color }) => {
            return <HomeIcon fill={color} width={iconSize} height={iconSize} />;
          },
        }}
      />
      <Screen
        component={History}
        name="History"
        options={{
          tabBarIcon: ({ color }) => {
            return (
              <HistoryIcon fill={color} width={iconSize} height={iconSize} />
            );
          },
        }}
      />
      <Screen
        component={Profile}
        name="Profile"
        options={{
          tabBarIcon: ({ color }) => {
            return (
              <ProfileIcon fill={color} width={iconSize} height={iconSize} />
            );
          },
        }}
      />
      <Screen
        component={Exercise}
        name="Exercise"
        options={{
          tabBarButton: () => null,
          tabBarItemStyle: { display: "none" },
        }}
      />
    </Navigator>
  );
};

export default AppRouter;
