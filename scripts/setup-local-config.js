/* eslint-env node */

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const configFiles = [
  ['constants/appSettings.example.json', 'constants/appSettings.local.json'],
  ['ios/GoogleService-Info.example.plist', 'ios/GoogleService-Info.plist'],
  ['android/app/google-services.example.json', 'android/app/google-services.json'],
];

for (const [example, local] of configFiles) {
  const destination = path.join(root, local);
  try {
    fs.copyFileSync(path.join(root, example), destination, fs.constants.COPYFILE_EXCL);
    fs.chmodSync(destination, 0o600);
    console.log(`Created ${local} from its example. Add your service settings before building.`);
  } catch (error) {
    if (error.code !== 'EEXIST') { throw error; }
  }
}
