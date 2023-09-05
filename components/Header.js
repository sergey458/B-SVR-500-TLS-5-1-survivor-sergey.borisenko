import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

export function Header ({ width = "100%", height = "auto", borderWidth = 1, borderColor = "#5034FF",
    borderRadius = 10, backgroundColor = "#5034FF", shadowColor = "#000", shadowOpacity = 0.2,
    shadowRadius = 8, elevation = 0.1, alignItems = "center", alignSelf = "flex-start",
    justifyContent = "center", padding = "4%", alignself = "center", children }) {


    return (
        <View
            style={{
                width: width, height: height, borderWidth: borderWidth, borderColor:
                borderColor, borderRadius: borderRadius, backgroundColor: backgroundColor, shadowRadius: shadowRadius,
                shadowColor: shadowColor, shadowOpacity: shadowOpacity, elevation: elevation, alignItems: alignItems,
                alignSelf: alignSelf, justifyContent: justifyContent, padding: padding, alignSelf: alignself, 
                position: "absolute", top: 0, marginTop: "5%"
            }}
        >
            {children}
        </View>
    );
}