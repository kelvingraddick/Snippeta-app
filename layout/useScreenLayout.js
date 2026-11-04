import { useEffect, useState } from 'react';
import { NativeEventEmitter, NativeModules, Platform, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export function screenLayout({ geometry = {}, insets, width, height, ios, isPad }) {
  const shortest = Math.min(geometry.screenWidth ?? 0, geometry.screenHeight ?? 0);
  const longest = Math.max(geometry.screenWidth ?? 0, geometry.screenHeight ?? 0);
  // Both Duo displays are wider in proportion than supported regular iPhones.
  // Use the built-in display, not window width, so phone landscape stays intact.
  const duo = !isPad && geometry.primary && shortest > 0 && longest / shortest < 1.6;
  const fullWidth = !!(ios && (isPad || duo));
  const bottomInset = fullWidth && duo && shortest < 600 && width > height
    ? Math.max(insets.bottom, insets.left, insets.right) : insets.bottom;
  return {
    fullWidth,
    bottomInset,
    headerInsets: fullWidth ? {
      paddingLeft: 20 + insets.left + (geometry.toolbarLeft ?? 0),
      paddingRight: 20 + insets.right + (geometry.toolbarRight ?? 0),
    } : undefined,
    contentWidth: width - (fullWidth ? 0 : insets.left + insets.right),
  };
}

export default function useScreenLayout() {
  const [geometry, setGeometry] = useState({});
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  useEffect(() => {
    const native = NativeModules.LayoutNative;
    if (Platform.OS !== 'ios' || !native) return;
    let mounted = true;
    const update = value => { if (mounted) setGeometry(value); };
    const subscription = new NativeEventEmitter(native).addListener('layoutGeometry', update);
    native.getGeometry().then(update).catch(() => {});
    return () => { mounted = false; subscription.remove(); };
  }, []);
  return screenLayout({ geometry, insets, width, height, ios: Platform.OS === 'ios', isPad: Platform.isPad });
}
