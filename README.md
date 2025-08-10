# milo-app (Expo + TypeScript)

## Dev
1. `npm i -g expo-cli` (si no lo tienes)
2. `npm install`
3. Añade tu `firebaseWebConfig` en `app.json > expo.extra.firebaseWebConfig`
4. `npm run start`

## Build (EAS)
1. `npm i -g eas-cli && eas login`
2. `eas init`
3. `eas build -p android --profile preview`
