
import { Button, StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';

export default function ComponenteContador({

    tituloAumentar, 
    tituloDiminuir,
}) {
 const [contador,setContador] = useState(0);
     return (
      <View style={styles.Conteine}>
        <Text>Contador: {contador}</Text> 
  
        <Button  title={tituloAumentar}
          onPress={()=>
         setContador(contador + 1)
         }/>
         <Button  title={tituloDiminuir}
          onPress={()=>
         setContador(contador - 1)
         }/>
       

       </View>
     );

    }
         const styles = StyleSheet.create({
      Conteine:{
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
    
         },
   
     });