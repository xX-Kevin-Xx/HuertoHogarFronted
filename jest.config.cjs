module.exports = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
  transform: {
    "^.+\\.(js|jsx)$": "babel-jest",
  },
  moduleNameMapper: {
    "\\.(css|less|scss|sass)$": "identity-obj-proxy",
    "\\.(jpg|jpeg|png|gif|webp|svg|avif)$": "<rootDir>/__mocks__/fileMock.js",
    "^react-leaflet$": "<rootDir>/__mocks__/reactLeafletMock.js",
  },
  transformIgnorePatterns: [
    "node_modules/(?!(react-leaflet|@react-leaflet|leaflet)/)"
  ],
};
