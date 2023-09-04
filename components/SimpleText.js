import {
    SafeAreaView,
    Text,
} from "react-native";

export function SimpleText({text = "default text", fontSize = 15, color = "#000"}) {
    return (
        <SafeAreaView style={{fontSize: fontSize, color: color, text: text}}>
            <Text style={{fontSize: fontSize, color: color }}>{text}</Text>
        </SafeAreaView>
    );
}