import React, { useState } from "react";
import {
    View,
    FlatList,
    Text,
    StyleSheet,
    TouchableOpacity,
} from "react-native";

export function RadioList({
    data,
    itemHeight = 25,
    itemPadding = 10,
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
        <View style={{ flex: 1 }}>
            <FlatList
                data={data}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    listItem: {
        flexDirection: "row",
        alignItems: "center",
        height: 50,
        paddingVertical: 10,
        paddingHorizontal: 20,
    },
    circle: {
        borderRadius: 50,
        marginRight: 10,
    },
});