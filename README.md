# Rick & Morty Vodnik (React Native + Expo)

Mobilna aplikacija v ogrodju Expo, ki pridobiva podatke o likih iz javnega spletnega API-ja in jih omogoča pregledovanje, iskanje ter filtriranje.

## Uporabljeni API
* **Rick and Morty API** (`https://rickandmortyapi.com/api/character`) — brezplačen javni REST API brez potrebe po API ključu.

## Funkcionalnosti
1. Pridobivanje seznama likov prek `fetch` z uporabo `useState` in `useEffect`.
2. Glavni zaslon s `FlatList` (slika in ime lika) ter podrobnostni zaslon z dodatnimi podatki.
3. Prikaz `ActivityIndicator` med nalaganjem, sporočilo o napaki z gumbom **Poskusi znova** ter osveževanje seznama z `RefreshControl`.
4. Iskanje po imenu in filtriranje po statusu (`Vsi`, `Alive`, `Dead`, `unknown`).

## Zagon projekta
1. Namesti in uskladi odvisnosti:
   ```bash
   npm install
   npx expo install --fix
   ```
2. Zaženi Expo strežnik:
   ```bash
   npx expo start -c
   ```
