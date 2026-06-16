import { Button, StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';
import { Image } from 'react-native';

export default function ComponenteContador({
  tituloAumentar,
  tituloDiminuir,
  tituloZerar,
  imagem,

}) {
  const [contador, setContador] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.Text}>Contador: {contador}</Text>

      <View style={styles.Conteiner2}>

        <Text>Você CLICOU {}</Text>

        <Image
        source={{uri:imagem}}
        style={styles.imagem}
          />
        <Button
          title={tituloAumentar}
          onPress={() => setContador(contador + 1)}
        />

        <Button
          title={tituloDiminuir}
          onPress={() => setContador(contador - 1)}
        />
         <Button
          title={tituloZerar}
          onPress={() => setContador(0)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    color:"red",
  },
  Text:{
    color: "pink",
  },
  Conteiner2:{
    gap:3,
    flexDirection:"row",
    justifyContent:"space-between",
    
    
  },
  imagem:{
    width:50,
    height: "auto",
  }
});