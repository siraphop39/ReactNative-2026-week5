import { FontAwesome } from "@expo/vector-icons";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

export default function Heartbeat() {
    const [count, setCount] = useState(0);

    return (
        <View>
            <View style={{ flexDirection: "row", padding: 20, justifyContent: "space-around", alignItems: "center" }}>
                <TouchableOpacity onPress={() => setCount(count + 1)}>
                    <FontAwesome name="heart" size={50} color="orange" />
                </TouchableOpacity>
                <Text style={{ fontSize: 40, color: "black" }}>{count}</Text>
            </View>
        </View>
    );
}