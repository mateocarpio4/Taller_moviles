// Estilos globales de la aplicación
import { StyleSheet } from 'react-native';

export const stylesGlobal = StyleSheet.create({
    container: {
    flex: 1,
    backgroundColor: '#776AA6',
    paddingTop: 20,
    paddingHorizontal: 16,
    },
    title: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    color:'#000000' ,
    marginBottom: 20,
    marginTop: 60,
    },
    text: {
    fontSize: 20,
    textAlign: 'center',
    color: '#7063BF',
    },
    formContainer: {
    backgroundColor:'#DBD8F2' ,
    borderRadius: 30,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    },
});