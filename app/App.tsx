import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import React, { useEffect, useState } from "react";
import { LogBox } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Provider } from "react-redux";
import { PersistGate } from 'redux-persist/integration/react';
import RootNavigator from "./src/navigation/RootNavigator";
import { persistor, store } from "./src/services/store";
import AnimatedSplash from "./src/components/AnimatedSplash";
// import { HotUpdater } from "@hot-updater/react-native";


LogBox.ignoreLogs([
  "Warning: MapPolyline uses the legacy contextTypes API",
  "ViewPropTypes will be removed from React Native"
]);

const App = () => {

  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <GestureHandlerRootView style={{ flex: 1 }}>
            <BottomSheetModalProvider>
              <RootNavigator />
            </BottomSheetModalProvider>
          </GestureHandlerRootView>
        </PersistGate>
      </Provider>
    </SafeAreaProvider>
  );
};

export default App;