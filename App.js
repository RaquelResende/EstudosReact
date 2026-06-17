
import { Button, StyleSheet, Text, View } from 'react-native';
import ComponenteContador from './src/Components/ComponenteContador';
import ComponenteInput from './src/Components/ComponenteInput';

export default function App() {
     return (

  <View style={style.Conteiner}>
  <ComponenteInput/>
  <ComponenteContador
   tituloAumentar = "Aumentar" 
   tituloDiminuir = "Diminuir"
   tituloZerar = "Zerar"
   imagem= "https://tse2.mm.bing.net/th/id/OIP.LZN7gk1xv6Fa7UFAIynWqwAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
  />

  
</View>

);
  
}
const style = StyleSheet.create({
  Conteiner:{
    flex:1,
    justifyContent: "center",
    alignItems:"center",
    backgroundColor:"#28292e",

  },
})
