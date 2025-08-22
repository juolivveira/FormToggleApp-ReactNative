import React from 'react';
import { View, Image } from 'react-native';

import { styles } from './LogoFormStyles';
import LogoAppForms from '../../../../assets/forma.png'

export function LogoForm() {
  return (
    <View style={styles.container}>
        <Image source={LogoAppForms} style={styles.logo}/>
    </View>
  );
}