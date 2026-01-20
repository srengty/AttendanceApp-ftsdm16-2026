import { MaterialIcons } from "@expo/vector-icons";
import { useFonts } from "expo-font";
import { Stack, Tabs } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Freehand: require("../assets/fonts/FREEHAND1.ttf"),
    "Itc-Dscr": require("../assets/fonts/ITCEDSCR1.ttf"),
  });
  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hide();
    }
    //setTimeout(()=>SplashScreen.hide(), 3000);
  });
  return (
    <Tabs>
      <Tabs.Screen
        name="(tabs)/index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <MaterialIcons size={28} name="house" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="(tabs)/about"
        options={{
          title: "About Us",
          tabBarIcon: ({ color }) => (
            <MaterialIcons size={28} name="rocket" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
