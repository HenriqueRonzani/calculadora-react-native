import {Text} from 'react-native-paper';
import {StyleSheet, View} from "react-native";

export default function NumberBox({value}) {
  return (
    <View style={styles.container}>
      <Text style={styles.numberText}>
        {value}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    width: '100%'
  },
  numberText: {
    fontSize: 70,
    fontWeight: 'bold',
    color: 'black',
  }
})