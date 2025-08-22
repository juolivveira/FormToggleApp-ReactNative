import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { View, Pressable } from 'react-native';

import styles from './Styles';
import { LogoForm } from '../../components/HomeComponents/LogoForm/LogoForm';
import { ButtonHome } from '../../components/HomeComponents/ButtonHome/ButtonHome';
import FormsScreen from '../Forms/FormsScreen';
import { FormsButton } from '../../components/FormsComponents/FormsButton/FormsButton';

export default function Home() {

      const [FormsState, setFormsOff] = useState(false)

  return (
    <View style={styles.container}>
      <View style={{display: FormsState ? "none" : "flex" }}>
        <LogoForm/>
      <Pressable onPress={()=> setFormsOff(true)}>
        <ButtonHome/>
      </Pressable>
      </View>
      
       <View style={{ display: FormsState ? 'flex' : 'none' }}>
        <FormsScreen />
        <Pressable onPress={() => setFormsOff(false)}>
          <FormsButton/>
        </Pressable>
      </View>
      <StatusBar style="auto" />

    </View>
  );
}