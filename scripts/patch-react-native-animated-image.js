/* eslint-env node */

const fs = require('fs');
const path = require('path');

const packageRoot = path.dirname(require.resolve('react-native/package.json'));
const packageJson = JSON.parse(fs.readFileSync(path.join(packageRoot, 'package.json'), 'utf8'));
if (packageJson.version !== '0.77.3') {
  throw new Error(`Review the animated image patch for React Native ${packageJson.version}.`);
}

const imageViewPath = path.join(packageRoot, 'Libraries', 'Image', 'RCTUIImageViewAnimated.mm');
const original = '    self.animatedImage = (UIImage<RCTAnimatedImage> *)image;';
const patched = [
  '    // Snippeta: reset UIKit image rendering state when a recycled icon becomes a GIF.',
  '    super.image = image;',
  original,
].join('\n');
const source = fs.readFileSync(imageViewPath, 'utf8');
if (!source.includes(patched)) {
  if (source.split(original).length !== 2) {
    throw new Error('React Native animated image source did not match the expected 0.77.3 implementation.');
  }
  fs.writeFileSync(imageViewPath, source.replace(original, patched));
}
