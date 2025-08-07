import { Image } from "expo-image";
import React from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Header = () => {
  return (
    <SafeAreaView>
      <View
        style={{
          padding: 10,
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 10,
          marginTop: 10,
        }}
      >
        <Image
          source={require("@/assets/images/personal.jpg")}
          style={{ width: 40, height: 40, borderRadius: 20 }}
        />
        <Text
          style={{
            color: "red",
          }}
        >
          {" "}
          hello react Native
        </Text>

        <Image
          source={require("@/assets/images/reactVsNext.png")}
          style={{ width: 40, height: 40, borderRadius: 20 }}
        />
      </View>
    </SafeAreaView>
  );
};

export default Header;
