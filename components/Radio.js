import React, { useState } from "react";
import { View, FlatList, Text, StyleSheet, TouchableOpacity } from "react-native";

export function RadioList({
  data,
  itemHeight = 10,
  itemPadding = 0,
  itemTextColor = "#FFF",
  itemTextSize = 14,
  circleColor = "#5034FF",
  circleSize = 20,
}) {
  const [selectedItem, setSelectedItem] = useState(null);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.listItem}
      onPress={() => setSelectedItem(item)}
    >
      <View
        style={[
          styles.circle,
          {
            backgroundColor:
              selectedItem === item ? circleColor : "#fff",
            borderWidth: 1,
            borderColor: circleColor,
            width: circleSize,
            height: circleSize,
          },
        ]}
      />
      <Text
        style={{
          color: itemTextColor,
          fontSize: itemTextSize,
          marginLeft: itemPadding,
        }}
      >
        {item.value}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={{ height: "10%"  }}>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal={true}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    marginRight: 10, // Espacement horizontal entre les éléments
  },
  circle: {
    borderRadius: 50,
    marginRight: 10,
  },
});
