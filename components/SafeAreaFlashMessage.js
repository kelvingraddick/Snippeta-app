import React, { useEffect, useState } from 'react';
import { NativeEventEmitter, NativeModules, Platform, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FlashMessage from 'react-native-flash-message';

export default function SafeAreaFlashMessage() {
  const insets = useSafeAreaInsets();
  const [controls, setControls] = useState({});
  useEffect(() => {
    const native = NativeModules.LayoutNative;
    if (Platform.OS !== 'ios' || !Platform.isPad || !native) return;
    const subscription = new NativeEventEmitter(native).addListener('layoutGeometry', setControls);
    native.getGeometry().then(setControls).catch(() => {});
    return () => subscription.remove();
  }, []);

  return (
    <View pointerEvents="box-none" style={[StyleSheet.absoluteFill, {
      top: insets.top,
      left: insets.left + (controls.toolbarLeft ?? 0),
      right: insets.right + (controls.toolbarRight ?? 0),
      bottom: insets.bottom,
    }]}>
      <FlashMessage position="top" statusBarHeight={0} />
    </View>
  );
}
