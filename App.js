
import { Button, StyleSheet, Text, View } from 'react-native';
import ComponenteContador from './src/Components/ComponenteContador';
import ComponenteStyles from './src/Components/ComponenteStyles';

export default function App() {
     return (

    <View style={style.Conteiner}>   
      <ComponenteStyles/>
    <ComponenteContador
    tituloAumentar = "Aumentar" 
  tituloDiminuir = "Diminuir"
  tituloZerar = "Zerar"
    />

    
  </View>

);
  
}
const style = StyleSheet.create({
  Conteiner:{
    flex:1,
    justifyContent: "center",
    alignItems:"center",
    backgroundColor:"black",

  },
})
