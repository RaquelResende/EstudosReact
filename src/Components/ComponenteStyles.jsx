import { StyleSheet,Text } from "react-native";
import { View } from "react-native-web";
import { Image } from "react-native-web";


export default  function ComponenteStyles(){
return(

    <View style={style.conteine}>
        <Text style={style.text1}>Primeiro texto</Text>
    </View>
)
}

const style = StyleSheet.create({
  conteine:{
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  text1:{
    fontSize: 24,
    color: "#ebebeb",
  },

})



