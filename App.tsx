import React from "react";
import { StyleSheet, TextInput, View } from "react-native";
import { KeyboardProvider } from "react-native-keyboard-controller";

export default function App() {
  const [text, onChangeText] = React.useState("");

  return (
    <View style={styles.container}>
      <KeyboardProvider>
        <TextInput
          style={{ height: 150, borderColor: "gray", borderWidth: 1 }}
          onChangeText={onChangeText}
          value={text}
          multiline
        />
      </KeyboardProvider>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 150,
    backgroundColor: "#fff",
    padding: 20,
  },
});
