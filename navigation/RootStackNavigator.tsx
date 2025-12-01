import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useTheme } from "@/hooks/useTheme";
import { getCommonScreenOptions } from "@/navigation/screenOptions";
import { HeaderTitle } from "@/components/HeaderTitle";
import { NeonColors } from "@/constants/theme";

import HomeScreen from "@/screens/HomeScreen";
import CategoryScreen from "@/screens/CategoryScreen";
import BookExpansionScreen from "@/screens/BookExpansionScreen";
import ReelViewerScreen from "@/screens/ReelViewerScreen";

export type Book = {
  id: string;
  title: string;
  authors: string[];
  category: string;
  rating: number;
  popularity: number;
  cover: string;
  description: string;
  publisher?: string;
  publishedDate?: string;
  pageCount?: number;
  neonColor: string;
};

export type RootStackParamList = {
  Home: undefined;
  Category: { category: string };
  BookExpansion: { book: Book };
  ReelViewer: { book: Book };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootStackNavigator() {
  const { theme, isDark } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        ...getCommonScreenOptions({ theme, isDark }),
        headerTintColor: NeonColors.cyan,
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerTitle: () => <HeaderTitle title="BOOKPULSEX" />,
          headerLargeTitle: false,
        }}
      />
      <Stack.Screen
        name="Category"
        component={CategoryScreen}
        options={({ route }) => ({
          headerTitle: route.params.category.toUpperCase(),
          headerBackTitle: "Back",
        })}
      />
      <Stack.Screen
        name="BookExpansion"
        component={BookExpansionScreen}
        options={{
          headerTitle: "",
          headerBackTitle: "Back",
        }}
      />
      <Stack.Screen
        name="ReelViewer"
        component={ReelViewerScreen}
        options={{
          headerShown: false,
          presentation: "fullScreenModal",
          animation: "fade",
        }}
      />
    </Stack.Navigator>
  );
}
