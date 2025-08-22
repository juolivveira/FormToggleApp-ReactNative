import React from 'react';
import { View } from 'react-native';
import { styles } from './FormsStyles';
import FormsInput from '../../components/FormsComponents/FormsInput/FormsInput';

export default function Forms() {
  
  return (
    <View style={styles.container}>
    <FormsInput></FormsInput>
    </View>
  );
}