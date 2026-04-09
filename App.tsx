import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import Cadastrar from './cadastraPessoa';

export default function App() {
  return (
    <View style={{ flex: 1 }}>
      <Cadastrar />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({});