import { useState } from "react";
import { StyleSheet,Text, TextInput, View, Button } from "react-native";





export default  function ComponenteInput(){

    const [nome, setNome]= useState("")
    const [texto, setTexto]= useState("")
return(
  <View>
    <TextInput style={style.Input} onChangeText={setTexto} value={texto} />
    <Button  onPress={()=> setNome(texto)} title="Enviar"/>
      <Text>{nome}</Text>
 
  </View>
   
)

}

const style = StyleSheet.create({
  Input:{
    borderWidth:1,
    borderColor:"#acc1c9",
    height:30,
    marginTop:30,
    borderBlockEndColor:"#acc1c9",
    fontSize:18,
    shadowRadius:10,
    borderRadius:3,
   
  },

  text1:{
    fontSize: 24,
    color: "#ebebeb",
  },

})



