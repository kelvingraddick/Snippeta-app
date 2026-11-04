import { screenLayout } from '../layout/useScreenLayout';

const insets = { top: 24, bottom: 34, left: 0, right: 84 };
const base = { ios: true, isPad: false, insets, width: 951, height: 669 };

test.each([[466, 678], [678, 466], [669, 951], [951, 669]])('Duo display %i x %i uses full-width content and safe headers', (screenWidth, screenHeight) => {
  expect(screenLayout({ ...base, geometry: { primary: true, screenWidth, screenHeight } })).toMatchObject({ fullWidth: true, contentWidth: 951, headerInsets: { paddingLeft: 20, paddingRight: 104 } });
});

test('regular iPhones keep their original safe-area layout even in wide landscape windows', () => {
  for (const [screenWidth, screenHeight] of [[402, 874], [874, 402], [375, 667]]) {
    expect(screenLayout({ ...base, geometry: { primary: true, screenWidth, screenHeight } })).toMatchObject({ fullWidth: false, contentWidth: 867, bottomInset: 34, headerInsets: undefined });
  }
});

test('front landscape final rows scroll above the camera; inner display retains its bottom inset', () => {
  expect(screenLayout({ ...base, geometry: { primary: true, screenWidth: 678, screenHeight: 466 } }).bottomInset).toBe(84);
  expect(screenLayout({ ...base, geometry: { primary: true, screenWidth: 951, screenHeight: 669 } }).bottomInset).toBe(34);
});

test('iPad content fills the window while headers clear window controls', () => {
  expect(screenLayout({ ...base, isPad: true, insets: { ...insets, right: 0 }, geometry: { toolbarLeft: 54 } })).toMatchObject({ fullWidth: true, headerInsets: { paddingLeft: 74, paddingRight: 20 } });
});

test('unknown, external and Android display geometry preserves the original treatment', () => {
  expect(screenLayout(base).fullWidth).toBe(false);
  expect(screenLayout({ ...base, geometry: { primary: false, screenWidth: 669, screenHeight: 951 } }).fullWidth).toBe(false);
  expect(screenLayout({ ...base, ios: false, isPad: true }).fullWidth).toBe(false);
});
