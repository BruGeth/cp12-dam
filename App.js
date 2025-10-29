import * as Location from 'expo-location';
import { useEffect , useState} from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Accelerometer } from 'expo-sensors';

export default function App() {
  const [location, setLocation] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [data, setData] = useState({
    x: 0,
    y: 0,
    z: 0
  });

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

    const subscription = Accelerometer.addListener(accData => {
      setData(accData);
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
        <Text>
          Velocidad: {(typeof location.speed === 'number' && location.speed >= 0)
            ? location.speed.toFixed(2) + ' m/s'
            : 'N/A'}
        </Text>
      </>
      ) : (
        <Text>Obteniendo ubicación...</Text>
      )}
      <Text style={{marginTop: 20 }}>
        Acelerómetro -{'>'} x: {data.x.toFixed(2)} | y: {data.y.toFixed(2)} | z: {data.z.toFixed(2)}
      </Text>
      {errorMsg && <Text style={styles.error}>{errorMsg}</Text>}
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
  error: { color: 'red', marginTop: 10 },
});
