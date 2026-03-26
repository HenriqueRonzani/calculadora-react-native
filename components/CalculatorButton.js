import {Button, Text} from "react-native-paper";
import {StyleSheet} from "react-native";

export default function CalculatorButton({title, onClick}) {
  return (
      <Button style={styles.button} onPress={onClick}>
        <Text style={styles.numberText}>{title}</Text>
      </Button>
  )
}

const styles = StyleSheet.create({
  button: {
    borderColor: '#6ac2cb',
    borderStyle: 'solid',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: 5,
    width: 80,
    height: 80,
    margin: 10
  },
  numberText: {
    fontSize: 25,
  }
})