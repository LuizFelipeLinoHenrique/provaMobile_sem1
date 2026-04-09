import { Dimensions, StyleSheet } from "react-native"

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ffffff',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    line: {
      flex: 1,
      width: 300,
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: '#dadada'
    },
    containerInput:{
      width: 200,
      height: 310,
      backgroundColor: '#dadada',
      alignItems: 'center',
      justifyContent: 'center',
    },
    textInput:{
      marginLeft: 10
    },
    baseText: {
      width: 270,
      height: 50,
      textAlign: 'center',
      justifyContent: 'center',
      fontSize: 25,
      marginTop: 120,
    },
    input: {
      marginTop: 10,
      marginBottom: 10,
      width: 200,
      height: 50,
      alignItems: 'center',
      backgroundColor: 'white',
      borderWidth: 1,
      borderRadius: 10
    },
    button: {
      marginBottom: 150,
      width: 150,
      height: 50,
      borderWidth: 1,
      borderRadius: 10,
      backgroundColor: '#0066ff',
      alignItems: 'center',
      justifyContent: 'center'
    },
    textButton: {
      textAlign: 'center',
      fontSize: 20,
      color: 'white'
    }
});