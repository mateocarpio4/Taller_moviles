import React, { useCallback } from 'react';
import { View, Text } from 'react-native';
import { stylesGlobal } from '../theme/appTheme';
import { StackScreenProps } from '@react-navigation/stack';
import { InputField } from '../components/InputField';
import { CustomButton } from '../components/CustomButton';

interface Props extends StackScreenProps<any, any> {}

export const InicioSesionScreens = ({ navigation }: Props) => {
  const [email, setEmail] = React.useState<string>('');
  const [password, setPassword] = React.useState<string>('');

  const handleLogin = useCallback(() => {
    if (email && password) {console.log('Login:', { email, password });
    }}, [email, password]);

  const handleNavigateToRegistro = useCallback(() => {
    navigation.navigate('Registro'); }, [navigation]);

  return (
    <View style={stylesGlobal.container}>
      <Text style={stylesGlobal.title}>Iniciar Sesión</Text>
      <View style={stylesGlobal.formContainer}>
        <InputField label="Email" placeholder="Correo" value={email}
          onChangeText={setEmail} keyboardType="email-address"/>
        <InputField label="Contraseña" placeholder="Ingresa tu contraseña"
          value={password} onChangeText={setPassword}/>
        <CustomButton title="Iniciar Sesión" onPress={handleLogin} />
        <CustomButton title="Ir a Registro" onPress={handleNavigateToRegistro}/>
      </View>
    </View>
  );
}
