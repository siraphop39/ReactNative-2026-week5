import { Image, View } from "react-native";

export default function Cover() {
  return (
    <View style={{ flexDirection: "row" }}>
      <Image
        style={{ flex: 1, resizeMode: "cover", aspectRatio: 5 / 2 }}
        source={{
          uri: "https://raw.githubusercontent.com/arc6828/myreactnative/master/assets/week3/room-6.jpg",
        }}
      />
    </View>
  );
}