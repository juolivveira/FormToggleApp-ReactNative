import React from 'react';
import { View, Text, TextInput} from 'react-native';
import { styles } from './FormsInputStyles';

export default function FormsComponents() {
  return (
    <View style={styles.container}>
        <View>
            <Text style={styles.TextComponent}>Name:</Text>
            <TextInput
        placeholder='Name'
        keyboardType='default'
        style={styles.InputBox}
        textAlign='center'
        />
        </View>
        <View>
        <Text style={styles.TextComponent}>Email:</Text>
        <TextInput
        placeholder='Email'
        keyboardType='email-address'
        style={styles.InputBox}
        textAlign='center'
        />
        </View>
        <View>
        <Text style={styles.TextComponent}>Phone Number:</Text>
        <TextInput
        placeholder='Phone Number'
        keyboardType='phone-pad'
        style={styles.InputBox}
        textAlign='center'
        />
        </View>
    </View>
  );
}