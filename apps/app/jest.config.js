const rnPreset = require('@react-native/jest-preset/jest-preset');

const transformIgnorePatterns = rnPreset.transformIgnorePatterns.map(pattern =>
  pattern.replace(
    '@react-native(-community)?)[\\/]',
    '@react-native(-community)?|nativewind|react-native-css-interop|@rn-primitives)[\\/]',
  ),
);

module.exports = {
  ...rnPreset,
  moduleNameMapper: {
    ...rnPreset.moduleNameMapper,
    '\\.css$': '<rootDir>/jest.styleMock.js',
    '^@workspace/ui-native/(.*)$': '<rootDir>/../../packages/ui-native/src/$1',
  },
  transformIgnorePatterns,
};
