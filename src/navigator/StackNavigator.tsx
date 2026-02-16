import { createStackNavigator } from '@react-navigation/stack';

import { RegistroScreens } from '../screens/RegistroScreens';
import { InicioSesionScreens } from '../screens/InicioSesionScreens';

const Stack = createStackNavigator();

export const StackNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="Inicio Sesion" component={InicioSesionScreens} />
      <Stack.Screen name="Registro" component={RegistroScreens} />
    </Stack.Navigator>
  );
};
