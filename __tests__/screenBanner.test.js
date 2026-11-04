import React from 'react';
import renderer, { act } from 'react-test-renderer';
import { DeviceEventEmitter, NativeModules, Platform, StyleSheet, View } from 'react-native';
import SafeAreaFlashMessage from '../components/SafeAreaFlashMessage';

jest.mock('react-native-safe-area-context', () => ({ useSafeAreaInsets: () => ({ top: 24, left: 0, right: 0, bottom: 20 }) }));
jest.mock('react-native-flash-message', () => 'FlashMessage');

const originalPad = Object.getOwnPropertyDescriptor(Platform, 'isPad');
const originalModule = NativeModules.LayoutNative;
let native;
beforeEach(() => {
  native = { addListener: jest.fn(), removeListeners: jest.fn(), getGeometry: jest.fn(async () => ({ toolbarLeft: 54, toolbarRight: 0 })) };
  NativeModules.LayoutNative = native;
});
afterEach(() => {
  if (originalPad) Object.defineProperty(Platform, 'isPad', originalPad);
  else delete Platform.isPad;
  NativeModules.LayoutNative = originalModule;
});

test('iPad banners avoid window controls and reclaim space when the window expands', async () => {
  Object.defineProperty(Platform, 'isPad', { configurable: true, get: () => true });
  let screen;
  await act(async () => { screen = renderer.create(<SafeAreaFlashMessage />); });
  const bounds = () => StyleSheet.flatten(screen.root.findByType(View).props.style);
  expect(bounds()).toMatchObject({ top: 24, left: 54, right: 0, bottom: 20 });
  act(() => DeviceEventEmitter.emit('layoutGeometry', { toolbarLeft: 0, toolbarRight: 0 }));
  expect(bounds().left).toBe(0);
  act(() => screen.unmount());
  expect(native.removeListeners).toHaveBeenCalled();
});

test('regular iPhone banners keep their existing safe-area bounds', async () => {
  Object.defineProperty(Platform, 'isPad', { configurable: true, get: () => false });
  let screen;
  await act(async () => { screen = renderer.create(<SafeAreaFlashMessage />); });
  expect(native.getGeometry).not.toHaveBeenCalled();
  expect(StyleSheet.flatten(screen.root.findByType(View).props.style)).toMatchObject({ top: 24, left: 0, right: 0, bottom: 20 });
  act(() => screen.unmount());
});
