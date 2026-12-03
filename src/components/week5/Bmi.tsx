import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Bmi() {
    const [weight, setWeight] = useState("70");
    const [height, setHeight] = useState("170");
    const [bmi, setBmi] = useState("0");
    const [text, setText] = useState("");

    const onPressButton = () => {
        const w = parseFloat(weight);
        const h = parseFloat(height);

        if (!(w > 0) || !(h > 0)) {
            setBmi("0");
            setText("");
            return;
        }

        const output = w / ((h / 100) * (h / 100));
        setBmi(output.toFixed(2));

        if (output < 18.5) {
            setText("Underweight");
        } else if (output < 25) {
            setText("Normal");
        } else if (output < 30) {
            setText("Overweight");
        } else if (output < 35) {
            setText("Obese");
        } else {
            setText("Extremely Obese");
        }
    };

    return (
        <View>
            {/* ชื่อ และ ID */}
            <Text style={{ fontSize: 24, textAlign: "center", color: "black" }}>สิรภพ นาคคำ</Text>
            <Text style={{ fontSize: 24, textAlign: "center", color: "black" }}>67122420039</Text>

            <View style={{ backgroundColor: "white", padding: 20, marginVertical: 10, borderRadius: 10, height: 120, justifyContent: "space-around" }}>
                <Text style={{ fontSize: 20 }}>Weight (kg.)</Text>
                <TextInput value={weight} onChangeText={setWeight} style={{ fontSize: 20 }} keyboardType="numeric" placeholder="Input your Weight ..." />
            </View>

            <View style={{ backgroundColor: "white", padding: 20, marginVertical: 10, borderRadius: 10, height: 120, justifyContent: "space-around" }}>
                <Text style={{ fontSize: 20 }}>Height (cm.)</Text>
                <TextInput value={height} onChangeText={setHeight} style={{ fontSize: 20 }} keyboardType="numeric" placeholder="Input your Height ..." />
            </View>

            <View style={{ flexDirection: "row", marginVertical: 10 }}>
                <View style={{ flex: 1, backgroundColor: "white", marginRight: 10, borderRadius: 10, height: 100, justifyContent: "center", alignItems: "center" }}>
                    <Text style={{ fontSize: 24 }}>{bmi}</Text>
                </View>
                <View style={{ flex: 1, backgroundColor: "white", marginLeft: 10, borderRadius: 10, height: 100, justifyContent: "center", alignItems: "center" }}>
                    <Text style={{ fontSize: 20, textAlign: "center" }}>{text}</Text>
                </View>
            </View>

            <TouchableOpacity onPress={onPressButton}>
                <View style={{ padding: 15, backgroundColor: "blue", borderRadius: 40 }}>
                    <Text style={{ fontSize: 28, textAlign: "center", color: "white" }}>Calculate</Text>
                </View>
            </TouchableOpacity>
        </View>
    );
}