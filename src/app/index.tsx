import { Text, View, StyleSheet, Button, TouchableOpacity } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>MM</Text>
        </View>

        <Text style={styles.title}>Максим Механічев</Text>
        <Text style={styles.subtitle}>React Native початківець · Вінниця</Text>

        <View style={styles.tagsRow}>
          <View style={styles.tag}>
            <Text style={styles.tagText}>React Native</Text>
          </View>
          <View style={styles.tag}>
            <Text style={styles.tagText}>TypeScript</Text>
          </View>
          <View style={styles.tag}>
            <Text style={styles.tagText}>UI</Text>
          </View>
        </View>

        <View style={styles.aboutBox}>
          <Text style={styles.aboutText}>
            Мене цікавить розробка мобільних застосунків і гарний інтерфейс.
            Вивчаю React Native, щоб створювати власні проєкти для iOS та
            Android. У вільний час люблю читати та подорожувати.
          </Text>
        </View>

        <View style={styles.buttonsBlock}>
          <Button
            title="Стандартна кнопка"
            color="#6C5CE7"
            onPress={() => console.log("Натиснуто стандартну кнопку!")}
          />

          <TouchableOpacity
            style={styles.customButton}
            onPress={() => console.log("Привіт від TouchableOpacity!")}
          >
            <Text style={styles.customButtonText}>Зв'язатися</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.outlineButton}
            activeOpacity={0.6}
            onPress={() => console.log("Натиснуто контурну кнопку!")}
          >
            <Text style={styles.outlineButtonText}>Показати привітання</Text>
          </TouchableOpacity>
        </View>

        <Text style={{ marginTop: 16, fontSize: 12, color: "#9AA0B4" }}>
          Домашнє завдання №1
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#1E1E2E",
  },
  card: {
    width: "90%",
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#D9DCE8",
    alignItems: "center",
    gap: 12,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#6C5CE7",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "bold",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1E1E2E",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    color: "#6C5CE7",
    textAlign: "center",
  },
  tagsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
  },
  tag: {
    backgroundColor: "#ECE9FF",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
  },
  tagText: {
    color: "#4B3FC2",
    fontSize: 13,
    fontWeight: "600",
  },
  aboutBox: {
    backgroundColor: "#F4F5FA",
    padding: 14,
    borderRadius: 12,
    width: "100%",
  },
  aboutText: {
    fontSize: 14,
    lineHeight: 21,
    color: "#3A3D52",
    textAlign: "center",
  },
  buttonsBlock: {
    width: "100%",
    gap: 12,
    marginTop: 4,
  },
  customButton: {
    backgroundColor: "#00B894",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  customButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  outlineButton: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "#00B894",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  outlineButtonText: {
    color: "#00B894",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
});