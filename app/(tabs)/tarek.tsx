import { ThemedView } from "@/components/ThemedView";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
// import HelloWave from "@/components/HelloWave";

const Tarek = () => {
  const styles = StyleSheet.create({
    titleContainer: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
    },
    stepContainer: {
      gap: 8,
      marginBottom: 8,
    },
    reactLogo: {
      height: 178,
      width: 290,
      bottom: 0,
      left: 0,
      position: "absolute",
    },
  });

  return (
    <View>
      <ThemedView style={styles.titleContainer}>
        <Text>hello world</Text>
        {/* <HelloWave /> */}
      </ThemedView>
    </View>
  );
};

export default Tarek;
