import { ScreenLayout } from "@/src/components/layout/ScreenLayout";
import { StyleSheet } from "react-native";

export default function Index() {
  return (
    <ScreenLayout>
      {/* Head */}
      <></>
      {/* Main Content */}
      {/* Footer */}
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#25292e",
    alignItems: "center",
    justifyContent: "center",
  },
  text: { 
    color: "#fff"
  }
})