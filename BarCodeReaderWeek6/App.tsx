import { useState } from "react";
import { StyleSheet, Text, View, Button } from "react-native";
import { CameraView, useCameraPermissions, BarcodeScanningResult } from "expo-camera";


export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState<boolean>(false)
  const [barcode, setBarcode] = useState<string>("")

  if (!permission) { // Jos ei ole vielä mitään tilaa
    return (
      <View style={styles.center}>
        <Text>Tarkistetaan kameran oikeuksia...</Text>
      </View>
    );
  }

  const handleBarcodeScanned = (result: BarcodeScanningResult): void => { // Scannauksen tallennus
    setScanned(true);
    setBarcode(result.data);
  };

  if (!permission.granted) { // Kameran sallinta
    return (
      <View style={styles.center}>
        <Text>Kameran käyttöoikeus tarvitaan</Text>
        <Button title="Salli kamera" onPress={requestPermission} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={StyleSheet.absoluteFillObject}
        facing="back"
        barcodeScannerSettings={{
          barcodeTypes: ["ean8", "ean13"],
        }}
        onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
      />

      {scanned && (
        <View style={styles.resultContainer}>
          <Text style={styles.text}>Viivakoodi: {barcode}</Text>
          <Button title="Skannaa uudelleen" onPress={() => setScanned(false)} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  resultContainer: {
    position: "absolute",
    bottom: 100,
    alignSelf: "center",
    backgroundColor: "#00000071",
    padding: 20,
    borderRadius: 10,
  },
  text: {
    color: "#fff",
    marginBottom: 10,
  },
});
