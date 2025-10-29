import * as Location from 'expo-location';
import { useEffect , useState} from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Accelerometer } from 'expo-sensors';

export default function App() {
  const [location, setLocation] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [accelerometerData, setAccelerometerData] = useState(null);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permiso denegado para acceder al GPS');
        return;
      }
      let location = await Location.getCurrentPositionAsync({});
      setLocation(location.coords);
    })();

    const subscription = Accelerometer.addListener(accelerometerData => {
      setAccelerometerData(accelerometerData);
    });

    return () => {
      subscription && subscription.remove();
    };

  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sensores del Dispositivo</Text>
      {location ? (
        <>
        <Text>Latitud: {location.latitude.toFixed(4)}</Text>
        <Text>Longitud: {location.longitude.toFixed(4)}</Text>
      </>
      ) : (
        <Text>Obteniendo ubicación...</Text>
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
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});
