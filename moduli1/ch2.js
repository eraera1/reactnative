import React from 'react';
import{Text,Stylesheet,View} from 'react-native';


const MainScreen=()=> {
    return <View>
        <Text>
            Hellooooo
        </Text>
    </View>
}
const styles=StyleSheet.create({
    container:{
        flex:1,

        backgroundColor: '#fff',
        margin: "15px",

    },
    textStyle:{
        fontSize: 30,
    }
});


export default MainScreen;