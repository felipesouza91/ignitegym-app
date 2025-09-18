import {
  createNativeStackNavigator,
  NativeStackNavigationProp,
} from "@react-navigation/native-stack";
import SignIn from "@src/screens/SignIn";
import SignUp from "@src/screens/SignUp";

import React from "react";

type AuthRoutesProps = {
  signin: undefined;
  signup: undefined;
};

export type AuthNavigationRoutesProps =
  NativeStackNavigationProp<AuthRoutesProps>;

const { Screen, Navigator } = createNativeStackNavigator();

const AuthRoutes: React.FC = () => {
  return (
    <Navigator initialRouteName="signin" screenOptions={{ headerShown: false }}>
      <Screen component={SignIn} name="signin" />
      <Screen component={SignUp} name="signup" />
    </Navigator>
  );
};

export default AuthRoutes;
