import React, { useCallback } from 'react';
import { View, Text } from 'react-native';
import { stylesGlobal } from '../theme/appTheme';
import { StackScreenProps } from '@react-navigation/stack';
import { InputField } from '../components/InputField';
import { CustomButton } from '../components/CustomButton';

interface Props extends StackScreenProps<any, any> {}

export const RegistroScreens = ({ navigation }: Props) => {
    const [nombres, setNombres] = React.useState<string>('');
    const [apellidos, setApellidos] = React.useState<string>('');
    const [celular, setCelular] = React.useState<string>('');
    const [email, setEmail] = React.useState<string>('');

    const handleGoBack = useCallback(() => {
    navigation.goBack();
    }, [navigation]);

    const handleRegistro = useCallback(() => {
    if (nombres && apellidos && celular && email) {
        console.log('Registro:', { nombres, apellidos, celular, email });
    }}, [nombres, apellidos, celular, email]);

    return (
        <View style={stylesGlobal.container}>
            <Text style={stylesGlobal.title}>Registro</Text>
            <View style={stylesGlobal.formContainer}>
                <InputField label="Nombres" placeholder="Tu nombre aquí"
                    value={nombres} onChangeText={setNombres}/>
                <InputField label="Apellidos" placeholder="Tu apellido aquí"
                    value={apellidos} onChangeText={setApellidos}/>
                <InputField label="Celular" placeholder="09X-XXX-XXXX" value={celular}
                    onChangeText={setCelular} keyboardType="phone-pad"/>
                <InputField label="Email" placeholder="Esctibe tu correo" value={email}
                    onChangeText={setEmail} keyboardType="email-address"/>
                <CustomButton title="Registrarse" onPress={handleRegistro} />
                <CustomButton title="Regresar" onPress={handleGoBack}/>
            </View>
        </View>
    );
}
