import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { FixMyMissScreen } from "../screens/FixMyMissScreen";
import { SwingUploadScreen } from "../screens/SwingUploadScreen";
import { CoachChatScreen } from "../screens/CoachChatScreen";
import { MissTrackerScreen } from "../screens/MissTrackerScreen";
import { PracticePlanScreen } from "../screens/PracticePlanScreen";
import { appTheme } from "../utils/theme";

type RootTabParamList = {
  Fix: undefined;
  Upload: undefined;
  Coach: undefined;
  Tracker: undefined;
  Plan: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

export function RootTabs(): JSX.Element {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: appTheme.colors.surface,
          borderTopColor: appTheme.colors.border,
          height: 72,
          paddingBottom: 10,
          paddingTop: 8
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "700",
          letterSpacing: 0.6
        },
        tabBarActiveTintColor: appTheme.colors.text,
        tabBarInactiveTintColor: appTheme.colors.textMuted,
        tabBarIcon: ({ color, size }) => {
          const iconMap: Record<keyof RootTabParamList, string> = {
            Fix: "target",
            Upload: "video-outline",
            Coach: "chat-processing-outline",
            Tracker: "chart-line",
            Plan: "calendar-check-outline"
          };
          const iconName = iconMap[route.name as keyof RootTabParamList] || "circle-outline";
          return <MaterialCommunityIcons name={iconName as never} color={color} size={size} />;
        }
      })}
    >
      <Tab.Screen name="Fix" component={FixMyMissScreen} options={{ title: "Fix My Miss" }} />
      <Tab.Screen name="Upload" component={SwingUploadScreen} options={{ title: "Swing Upload" }} />
      <Tab.Screen name="Coach" component={CoachChatScreen} options={{ title: "AI Coach" }} />
      <Tab.Screen name="Tracker" component={MissTrackerScreen} options={{ title: "Tracker" }} />
      <Tab.Screen name="Plan" component={PracticePlanScreen} options={{ title: "Plan" }} />
    </Tab.Navigator>
  );
}
