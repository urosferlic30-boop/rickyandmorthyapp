import React, { useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
} from 'react-native';

export default function CharacterDetailScreen({ route, navigation }) {
  const { character } = route.params;

  useEffect(() => {
    navigation.setOptions({ title: character.name });
  }, [character, navigation]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Image source={{ uri: character.image }} style={styles.heroImage} />

      <View style={styles.card}>
        <Text style={styles.title}>{character.name}</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Status:</Text>
          <Text style={styles.value}>{character.status}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Vrsta:</Text>
          <Text style={styles.value}>{character.species}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Tip:</Text>
          <Text style={styles.value}>{character.type || 'Ni navedeno'}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Spol:</Text>
          <Text style={styles.value}>{character.gender}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Izvor:</Text>
          <Text style={styles.value}>{character.origin?.name || 'Neznano'}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Zadnja lokacija:</Text>
          <Text style={styles.value}>{character.location?.name || 'Neznano'}</Text>
        </View>

        <View style={[styles.row, styles.lastRow]}>
          <Text style={styles.label}>Število epizod:</Text>
          <Text style={styles.value}>{character.episode?.length || 0}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  content: {
    padding: 16,
  },
  heroImage: {
    width: '100%',
    height: 300,
    borderRadius: 16,
    backgroundColor: '#E5E7EB',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 14,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    gap: 12,
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  value: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    flex: 1,
    textAlign: 'right',
  },
});