/* eslint-env node */

const fs = require('fs');
const path = require('path');

const packageRoot = path.resolve(__dirname, '..', 'node_modules', 'react-native-file-access');
const packageJsonPath = path.join(packageRoot, 'package.json');
const specPath = path.join(packageRoot, 'src', 'NativeFileAccess.ts');

if (!fs.existsSync(packageJsonPath) || !fs.existsSync(specPath)) {
  throw new Error('react-native-file-access is not installed.');
}

const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
if (packageJson.version !== '4.0.4') {
  throw new Error(`Unsupported react-native-file-access version: ${packageJson.version}`);
}

const originalImport = "import type { CodegenTypes, TurboModule } from 'react-native';";
const compatibleImport = [
  "import type { TurboModule } from 'react-native';",
  "import type { EventEmitter, Int32 } from 'react-native/Libraries/Types/CodegenTypes';",
].join('\n');
const partiallyCompatibleImport = [
  originalImport,
  "import type { EventEmitter } from 'react-native/Libraries/Types/CodegenTypes';",
].join('\n');

let source = fs.readFileSync(specPath, 'utf8');
if (!source.includes('CodegenTypes.') && source.includes('EventEmitter<') && source.includes('Int32')) {
  process.exit(0);
}
if (source.includes(partiallyCompatibleImport)) {
  source = source.replace(partiallyCompatibleImport, compatibleImport);
} else if (source.includes(originalImport)) {
  source = source.replace(originalImport, compatibleImport);
} else {
  throw new Error('react-native-file-access codegen spec did not match the expected 4.0.4 source.');
}

source = source
  .replaceAll('CodegenTypes.EventEmitter<', 'EventEmitter<')
  .replaceAll('CodegenTypes.Int32', 'Int32');

fs.writeFileSync(specPath, source);
