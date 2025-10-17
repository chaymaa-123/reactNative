import React from 'react';
import { Image, StyleSheet, View, Text } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      {/* Carte Étudiante */}
      <View style={styles.card}>
        {/* Logo + Nom de l'école en haut */}
        <View style={styles.header}>
          <Image
            source={require('./assets/emsi.png')} // logo EMSI
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.schoolName}>EMSI MAARIF</Text>
        </View>

        {/* Section photo + infos */}
        <View style={styles.personal}>
          {/* Photo perso à gauche */}
          <Image
            source={require('./assets/image.png')} // ta photo perso
            style={styles.photo}
          />

          {/* Infos à droite */}
          <View style={styles.info}>
            <Text style={styles.label}>
              Nom : <Text style={styles.value}>amdaai</Text>
            </Text>
            <Text style={styles.label}>
              Prénom : <Text style={styles.value}>chaymaa</Text>
            </Text>
            <Text style={styles.label}>
              Année universitaire : <Text style={styles.value}>2025 / 2026</Text>
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center', 
    alignItems: 'center',     
    backgroundColor: '#f0f2f5',
    padding: 20,
  },
card: {
  backgroundColor: '#fff',
  paddingTop: 10,     // réduit l’espace en haut
  paddingBottom: 20,  // garde un peu d’espace en bas
  paddingHorizontal: 20,
  borderRadius: 15,
  alignItems: 'center',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.1,
  shadowRadius: 6,
  elevation: 5,
  width: '100%',
},


logo: {
    width: 150,      // logo plus large
    height: 120,     // logo plus grand
    marginRight: 20, // espace avec le texte
},
schoolName: {
    fontSize: 26,    // texte un peu plus grand
    fontWeight: 'bold',
    color: '#1f2937',
    letterSpacing: 1,
},
header: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  paddingTop: 0,          // pas d’espace à l’intérieur
  marginTop: -20,          // remonte le header de 20 pixels
  marginBottom: -25,        // espace sous le header
},


  personal: {
    flexDirection: 'row',   // photo à gauche, infos à droite
    alignItems: 'center',
  },
  photo: {
    width: 120,
    height: 120,
    borderRadius: 15,
    marginRight: 20,
  },
  info: {
    flex: 1,
  },
  label: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 6,
  },
  value: {
    fontSize: 16,
    color: '#111827',
    fontWeight: 'bold',
  },
});
