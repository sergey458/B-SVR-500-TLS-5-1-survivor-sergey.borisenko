import React from 'react';
import { TouchableOpacity } from "react-native";
import { SimpleText } from "./SimpleText";

export function ButtonFull ({ width = "50%", height = "auto", borderWidth = 1, borderColor = "#4b5bf5",
    borderRadius = 30, backgroundColor = "#4b5bf5", shadowColor = "#000", shadowOpacity = 0.2,
    shadowRadius = 8, elevation = 0.1, alignItems = "center", alignSelf = "flex-start",
    justifyContent = "center", padding = "5%", alignself = "center", text = "default text", link = "",
    textColor = "#FFF", navigation, onPress }) {

    const handlePress = () => {
        if (link && link.trim() !== "") {
            if (navigation)
                navigation.navigate(link);
            else
                console.error("navigation is undefined");
        }
        if (onPress)
            onPress();
    };

    return (
        <TouchableOpacity
            style={{
                width: width, height: height, borderWidth: borderWidth, borderColor:
                borderColor, borderRadius: borderRadius, backgroundColor: backgroundColor, shadowRadius: shadowRadius,
                shadowColor: shadowColor, shadowOpacity: shadowOpacity, elevation: elevation, alignItems: alignItems,
                alignSelf: alignSelf, justifyContent: justifyContent, padding: padding, alignSelf: alignself
            }}
            onPress={handlePress}
        >
            <SimpleText text={text} color={textColor} />
        </TouchableOpacity>
    );
}