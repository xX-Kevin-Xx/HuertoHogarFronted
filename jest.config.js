export default {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
  transform: {
    "^.+\\.(js|jsx)$": "babel-jest",
  },
  moduleNameMapper: {
    // 🟢 Corrige la expresión regular para los estilos
    "\\.(css|less|scss|sass)$": "identity-obj-proxy",

    // Mock de archivos multimedia (imágenes, etc.)
    "\\.(jpg|jpeg|png|gif|webp|svg|avif)$": "<rootDir>/__mocks__/fileMock.js",
  },
  transformIgnorePatterns: [
    "node_modules/(?!(react-leaflet|@react-leaflet|leaflet)/)",
  ],
};
