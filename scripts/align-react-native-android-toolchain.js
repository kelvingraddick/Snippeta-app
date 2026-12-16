/* eslint-env node */

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const plugin = path.dirname(require.resolve('@react-native/gradle-plugin/package.json'));
const catalogPath = path.join(plugin, 'gradle', 'libs.versions.toml');
const buildFile = fs.readFileSync(path.join(root, 'android', 'build.gradle'), 'utf8');
const catalog = fs.readFileSync(catalogPath, 'utf8');
const kotlinVersion = buildFile.match(/kotlinVersion\s*=\s*"([\d.]+)"/)?.[1];
const kotlinEntry = /^kotlin = "[^"]+"$/m;
if (!kotlinVersion || !kotlinEntry.test(catalog)) {
  throw new Error('Unable to align the React Native Android Kotlin version.');
}

// Match the app's Kotlin interfaces while retaining the AGP APIs this plugin was written against.
const aligned = catalog.replace(kotlinEntry, `kotlin = "${kotlinVersion}"`);
if (aligned !== catalog) {
  fs.writeFileSync(catalogPath, aligned);
}

// Kotlin 2.2 no longer accepts the 1.7 API level used by the RN 0.77 plugin.
for (const moduleName of ['react-native-gradle-plugin', 'settings-plugin', 'shared', 'shared-testutil']) {
  const gradlePath = path.join(plugin, moduleName, 'build.gradle.kts');
  const source = fs.readFileSync(gradlePath, 'utf8');
  const updated = source.replace(
    'apiVersion.set(KotlinVersion.KOTLIN_1_7)',
    'apiVersion.set(KotlinVersion.KOTLIN_1_8)',
  );
  if (updated !== source) {
    fs.writeFileSync(gradlePath, updated);
  }
}
