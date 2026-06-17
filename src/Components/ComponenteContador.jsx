import { Button, StyleSheet, Text, Text1, View } from 'react-native';
import { useState } from 'react';
import { Image} from 'react-native';

export default function ComponenteContador({
  tituloAumentar,
  tituloDiminuir,
  tituloZerar,
  imagem,

}) {
  const [contador, setContador] = useState(0);

  return (
    <View style={styles.container}>
     <Text style={styles.Text1}>Primeiro texto</Text>
       <Image
        source={{uri:imagem}}
        style={styles.imagem}
          />
      <Text style={styles.Text}>Contador: {contador}</Text>
    
        <View style={styles.Conteiner3}>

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
    
  },
 
  Conteiner3:{
    gap:3,
    flexDirection:"row",
    justifyContent:"space-evenly",
  
  },
    Text1:{
      marginBottom:20,
    fontSize: 24,
    color: "#ebebeb",
  },
   Text:{
    justifyContent:"center",
    color: "white",
    padding:30,
    
  },
  imagem:{
    width:350,
    height: 150,
    marginBottom:90,
  }
});