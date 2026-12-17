import { FontAwesome } from "@expo/vector-icons";
import { Text, View } from "react-native";

export default function MyIcon(props: any) {
  return (
    <View style={{ flex: 1, alignItems: "center" }}>
      <FontAwesome name={props.name} size={props.size} color={props.color} />
      <Text>{props.title}</Text>
    </View>
  );
}