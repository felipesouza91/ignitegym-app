import {
  Roboto_400Regular,
  Roboto_700Bold,
  useFonts,
} from "@expo-google-fonts/roboto";
import Loading from "@src/components/Loading";
import Routes from "@src/routes";
import { StatusBar } from "expo-status-bar";

import { GluestackUIProvider } from "@gluestack-ui/themed";
import { config } from "./config/gluestack-ui.config";


export default function App() {
  const [loaded] = useFonts({
    Roboto_700Bold,
    Roboto_400Regular,
  });



  return (
    <GluestackUIProvider config={config}>
      <StatusBar style="light" translucent />
      {loaded ? <Routes /> : <Loading />}
    </GluestackUIProvider>
  );
}
