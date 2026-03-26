import {StyleSheet, View} from 'react-native';
import NumberBox from "./components/NumberBox";
import {useState} from "react";
import CalculatorButton from "./components/CalculatorButton";
import {Text} from "react-native-paper";

export default function App() {
  const [previous, setPrevious] = useState("0");
  const [previousOperand, setPreviousOperand] = useState("");

  const [value, setValue] = useState("0");

  const handleNumberClick = (appendValue) => {
    if (value === "0")
      setValue(appendValue)
    else
      setValue(value + appendValue);
  }

  const clearValue = () => {
    setValue("0");
  }

  const clearAll = () => {
    setValue("0");
    setPrevious("");
    setPreviousOperand("");
  }

  const calculateOperand = (value, value2, operand) => {
    switch (operand) {
      case '+': return parseFloat(value) + parseFloat(value2);
      case '-': return parseFloat(value) - parseFloat(value2);
      case '/': return parseFloat(value) / parseFloat(value2);
      case '*': return parseFloat(value) * parseFloat(value2);
      default: return value2;
    }
  }

  const handleOperandClick = (operand) => {
    if (previous) {
      setValue(calculateOperand(previous, value, previousOperand));
    }
    setPrevious(value)
    setPreviousOperand(operand)
    clearValue()
  }

  const handleEqual = () => {
    if (previous) {
      setValue(calculateOperand(previous, value, previousOperand));
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.box}>
        <Text>Calculadora do Henrique Ronzani</Text>
        <View style={styles.displayContainer}>
          <NumberBox value={value} />
        </View>

        <View style={styles.column}>

          <View style={styles.row}>
            <CalculatorButton title={"-"} onClick={() => handleOperandClick("-")}/>
            <CalculatorButton title={"+"} onClick={() => handleOperandClick("+")}/>
            <CalculatorButton title={"C"} onClick={clearAll}/>
            <CalculatorButton title={"0"} onClick={() => handleNumberClick("0")}/>

          </View>

          <View style={styles.row}>
            <CalculatorButton title={"*"} onClick={() => handleOperandClick("*")}/>
            <CalculatorButton title={"9"} onClick={() => handleNumberClick("9")}/>
            <CalculatorButton title={"8"} onClick={() => handleNumberClick("8")}/>
            <CalculatorButton title={"7"} onClick={() => handleNumberClick("7")}/>
          </View>

          <View style={styles.row}>
            <CalculatorButton title={"/"} onClick={() => handleOperandClick("/")}/>
            <CalculatorButton title={"6"} onClick={() => handleNumberClick("6")}/>
            <CalculatorButton title={"5"} onClick={() => handleNumberClick("5")}/>
            <CalculatorButton title={"4"} onClick={() => handleNumberClick("4")}/>
          </View>

          <View style={styles.row}>
            <CalculatorButton title={"="} onClick={handleEqual}/>
            <CalculatorButton title={"3"} onClick={() => handleNumberClick("3")}/>
            <CalculatorButton title={"2"} onClick={() => handleNumberClick("2")}/>
            <CalculatorButton title={"1"} onClick={() => handleNumberClick("1")}/>
          </View>

        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    display: "flex",
    width: "100%",
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  box: {
    width: '100%',
    height: '100%',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    gap: 10
  },
  displayContainer: {
    width: '100%',
    padding: 20,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    backgroundColor: '#eee'
  },
  row: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between'
  },
  column: {
    flexDirection: 'column',
    justifyContent: 'space-between'
  }
});
