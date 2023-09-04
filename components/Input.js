import { TextInput, SafeAreaView } from "react-native";

export function SimpleInput({ width = "90%", height = "auto", borderWidth = 1, borderColor = "#4b5bf5",
    borderRadius = 30, backgroundColor = "#FFF", shadowColor = "#000", shadowOpacity = 0.2,
    shadowRadius = 8, elevation = 0.1, alignItems = "flex-start", alignSelf = "flex-start",
    justifyContent = "center", padding = "2%", alignself = "center", placeholder = "default placeholder",
    placeholderTextColor = "#999", maxLength = 40, multiline = true, defaultValue = undefined, secureTextEntry = false, onChangeText = undefined}) {
    return (
        <SafeAreaView style={{
            width: width, height: height, borderWidth: borderWidth, borderColor: borderColor,
            borderRadius: borderRadius, backgroundColor: backgroundColor, shadowRadius: shadowRadius,
            shadowColor: shadowColor, shadowOpacity: shadowOpacity, elevation: elevation, alignItems: alignItems,
            alignSelf: alignSelf, justifyContent: justifyContent, alignSelf: alignself
        }}>
            <TextInput style={{ width: "100%", height: "100%", borderWidth: 0, borderColor: "transparent", padding: padding }}
                placeholder={placeholder}
                placeholderTextColor={placeholderTextColor}
                maxLength={maxLength}
                multiline={multiline}
                defaultValue={defaultValue}
                secureTextEntry={secureTextEntry}
                onChangeText={onChangeText}
            />
        </SafeAreaView>
    );
}