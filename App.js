import { StatusBar } from "expo-status-bar";
import { Component, useState } from "react";
import {
  Alert,
  Button,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableHighlight,
  TouchableOpacity,
  View,
  ScrollView
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  return (
    <SafeAreaView>
      <ScrollView >
        <View style={styles.container}>
          <Text>Welcome to FT SD M 16 class!</Text>
          <Hr color="red" width="80%" />
          <SayHello guestName="Serhout" title="Mr." age={23} />
          <SayHi />
          <Sousdei />
          <TouchableOpacity activeOpacity={0.3}>
            <Image
              resizeMode="repeat"
              source={{ uri: "https://picsum.photos/120/120" }}
              style={{ width: 300, height: 200 }}
              loadingIndicatorSource={require("./assets/loading.gif")}
            />
          </TouchableOpacity>
          <TouchableHighlight
            activeOpacity={0.3}
            underlayColor="#DDDDDD"
            onPress={() => {
              console.log("pressed");
            }}
          >
            <View style={{ backgroundColor: "#DDDDDD", padding: 10 }}>
              <Text>Press to Highlight!</Text>
            </View>
          </TouchableHighlight>
          <Button onPress={() => Alert.alert("Hello")} title="Press Me!" />
            <Image
              resizeMode="cover"
              source={{ uri: "https://picsum.photos/id/200/300/200" }}
              style={styles.image}
              loadingIndicatorSource={require("./assets/loading.gif")}
            />
            <Image
              resizeMode="cover"
              source={{ uri: "https://picsum.photos/id/25/300/200" }}
              style={styles.image}
              loadingIndicatorSource={require("./assets/loading.gif")}
            />
            <Image
              resizeMode="cover"
              source={{ uri: "https://picsum.photos/id/75/300/200" }}
              style={styles.image}
              loadingIndicatorSource={require("./assets/loading.gif")}
            />
            <Image
              resizeMode="cover"
              source={{ uri: "https://picsum.photos/id/111/300/200" }}
              style={styles.image}
              loadingIndicatorSource={require("./assets/loading.gif")}
            />
          <StatusBar style="auto" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    width: '100%',
    rowGap: 5,
    padding: 5
  },
  image: {
    width: '50%', height: 200
  }
});
// react native function component
function Hr({ color = "red", width = "30%" }) {
  // const {color="red", width="30%"} = props;
  return (
    <View
      style={{
        borderBottomColor: color,
        width: width,
        borderBottomWidth: StyleSheet.hairlineWidth,
      }}
    />
  );
}
function SayHello(props) {
  let [color, setColor] = useState("blue");
  function handlePress() {
    setColor("red");
    console.log(color);
  }
  return (
    <View>
      <Pressable onPress={handlePress}>
        <Text style={{ color: color }}>
          Hello {props.title} {props.guestName}! (Age: {props.age})
        </Text>
      </Pressable>
    </View>
  );
}
// react native class component
class SayHi extends Component {
  state = { color: "blue" };
  handlePress() {
    this.setState({ color: "red" });
  }
  render() {
    return (
      <View>
        <Pressable onPress={() => this.handlePress()}>
          <Text style={{ color: this.state.color }}>Hi Guys!</Text>
        </Pressable>
      </View>
    );
  }
}
class Sousdei extends SayHi {}
