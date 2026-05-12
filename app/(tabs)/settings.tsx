import { Picker } from "@react-native-picker/picker";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Currency, useSettings } from "../../context/SettingsContext";

const CURRENCIES: { label: string; value: Currency }[] = [
  { label: "USD - US Dollar ($)", value: "USD" },
  { label: "EUR - Euro (€)", value: "EUR" },
  { label: "GBP - British Pound (£)", value: "GBP" },
  { label: "JPY - Japanese Yen (¥)", value: "JPY" },
  { label: "AUD - Australian Dollar (A$)", value: "AUD" },
  { label: "CAD - Canadian Dollar (C$)", value: "CAD" },
  { label: "INR - Indian Rupee (₹)", value: "INR" },
];

export default function SettingsScreen() {
  const { currency, setCurrency } = useSettings();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.kicker}>App controls</Text>
        <Text style={styles.title}>Settings</Text>

        {/* Currency Setting */}
        <View style={styles.settingCard}>
          <Text style={styles.settingLabel}>Currency Preference</Text>
          <Text style={styles.settingDescription}>
            Select your preferred currency for all price displays
          </Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={currency}
              onValueChange={(value) => setCurrency(value as Currency)}
              style={styles.picker}
            >
              {CURRENCIES.map((curr) => (
                <Picker.Item
                  key={curr.value}
                  label={curr.label}
                  value={curr.value}
                />
              ))}
            </Picker>
          </View>
          <View style={styles.selectedCurrencyInfo}>
            <Text style={styles.selectedLabel}>Currently Selected:</Text>
            <View style={styles.currencyBadge}>
              <Text style={styles.currencyBadgeText}>
                {CURRENCIES.find((c) => c.value === currency)?.label}
              </Text>
            </View>
          </View>
        </View>

        {/* Info Section */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>About</Text>
          <Text style={styles.infoText}>
            Your selected currency will be used throughout the app to display
            all subscription costs and monthly totals.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F5FF",
  },
  content: {
    padding: 24,
    flex: 1,
  },
  kicker: {
    color: "#6D4DD6",
    fontSize: 14,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  title: {
    color: "#111827",
    fontSize: 32,
    fontWeight: "800",
    marginBottom: 24,
  },
  settingCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 8,
  },
  settingDescription: {
    fontSize: 13,
    color: "#6B7280",
    marginBottom: 16,
    lineHeight: 19,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    overflow: "hidden",
    marginBottom: 16,
  },
  picker: {
    height: 50,
    color: "#111827",
  },
  selectedCurrencyInfo: {
    backgroundColor: "#F3F4F6",
    borderRadius: 8,
    padding: 12,
  },
  selectedLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6B7280",
    marginBottom: 8,
  },
  currencyBadge: {
    backgroundColor: "#E0EBFF",
    borderLeftWidth: 4,
    borderLeftColor: "#0F6FFF",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 6,
  },
  currencyBadgeText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0F6FFF",
  },
  infoCard: {
    backgroundColor: "#F0F9FF",
    borderLeftWidth: 4,
    borderLeftColor: "#0284C7",
    borderRadius: 8,
    padding: 16,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0284C7",
    marginBottom: 8,
  },
  infoText: {
    fontSize: 13,
    color: "#4B5563",
    lineHeight: 19,
  },
});
