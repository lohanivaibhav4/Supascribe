import { Picker } from "@react-native-picker/picker";
import { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSettings } from "../../context/SettingsContext";
import {
    Subscription,
    useSubscriptions,
} from "../../context/SubscriptionContext";

type IconType = "app" | "emoji" | "initials";

const APP_ICON_OPTIONS = [
  { label: "Netflix", value: "netflix", icon: "play-circle-outline" },
  { label: "Spotify", value: "spotify", icon: "musical-notes-outline" },
  { label: "Adobe", value: "adobe", icon: "layers-outline" },
  { label: "YouTube", value: "youtube", icon: "logo-youtube" },
  { label: "Amazon", value: "amazon", icon: "cart-outline" },
  { label: "Disney+", value: "disney", icon: "film-outline" },
  { label: "Hulu", value: "hulu", icon: "tv-outline" },
  { label: "Apple", value: "apple", icon: "logo-apple" },
];

export default function AddScreen() {
  const { addSubscription } = useSubscriptions();
  const { getCurrencySymbol } = useSettings();
  const [name, setName] = useState("");
  const [cost, setCost] = useState("");
  const [billingCycle, setBillingCycle] = useState("monthly");
  const [iconType, setIconType] = useState<IconType>("initials");
  const [iconValue, setIconValue] = useState("netflix");
  const [emojiValue, setEmojiValue] = useState("🎬");
  const [customCycleValue, setCustomCycleValue] = useState("1");
  const [customCycleUnit, setCustomCycleUnit] = useState<
    "days" | "weeks" | "months" | "years"
  >("months");
  const [activationDate, setActivationDate] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [isActive, setIsActive] = useState(true);
  const [reminder, setReminder] = useState(true);

  const handleAddSubscription = () => {
    if (!name.trim() || !cost.trim()) {
      alert("Please fill in all required fields");
      return;
    }

    const newSub: Subscription = {
      id: Date.now().toString(),
      name,
      iconType,
      iconValue:
        iconType === "app"
          ? iconValue
          : iconType === "emoji"
            ? emojiValue
            : undefined,
      billingCycle: billingCycle as any,
      customCycleValue:
        billingCycle === "custom" ? parseInt(customCycleValue) : undefined,
      customCycleUnit: billingCycle === "custom" ? customCycleUnit : undefined,
      cost: parseFloat(cost),
      activationDate,
      status: isActive ? "active" : "inactive",
      reminder,
      createdAt: new Date().toISOString(),
    };

    addSubscription(newSub);
    setName("");
    setCost("");
    setBillingCycle("monthly");
    setIconType("initials");
    setIconValue("netflix");
    setEmojiValue("🎬");
    setCustomCycleValue("1");
    setCustomCycleUnit("months");
    setActivationDate(new Date().toISOString().split("T")[0]);
    setIsActive(true);
    setReminder(true);
    alert("Subscription added successfully!");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.kicker}>New subscription</Text>
        <Text style={styles.title}>Add</Text>

        {/* Name Field */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Subscription Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Netflix, Spotify"
            value={name}
            onChangeText={setName}
            placeholderTextColor="#B0B9C8"
          />
        </View>

        {/* Icon Selection */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Subscription Icon</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={iconType}
              onValueChange={(value) => setIconType(value as IconType)}
              style={styles.picker}
            >
              <Picker.Item label="Use initials" value="initials" />
              <Picker.Item label="Pick app icon" value="app" />
              <Picker.Item label="Use emoji" value="emoji" />
            </Picker>
          </View>
        </View>

        {iconType === "app" && (
          <View style={styles.formGroup}>
            <Text style={styles.label}>App Icon</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={iconValue}
                onValueChange={setIconValue}
                style={styles.picker}
              >
                {APP_ICON_OPTIONS.map((option) => (
                  <Picker.Item
                    key={option.value}
                    label={option.label}
                    value={option.value}
                  />
                ))}
              </Picker>
            </View>
          </View>
        )}

        {iconType === "emoji" && (
          <View style={styles.formGroup}>
            <Text style={styles.label}>Emoji Icon</Text>
            <TextInput
              style={styles.input}
              value={emojiValue}
              onChangeText={setEmojiValue}
              placeholder="Tap the emoji keyboard and choose one"
              placeholderTextColor="#B0B9C8"
            />
          </View>
        )}

        {/* Billing Cycle Selection */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Billing Cycle *</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={billingCycle}
              onValueChange={setBillingCycle}
              style={styles.picker}
            >
              <Picker.Item label="Daily" value="daily" />
              <Picker.Item label="Weekly" value="weekly" />
              <Picker.Item label="Monthly" value="monthly" />
              <Picker.Item label="Yearly" value="yearly" />
              <Picker.Item label="Custom" value="custom" />
            </Picker>
          </View>
        </View>

        {/* Custom Billing Cycle */}
        {billingCycle === "custom" && (
          <View style={styles.customBillingContainer}>
            <View style={styles.customBillingRow}>
              <View style={styles.customInputHalf}>
                <Text style={styles.label}>Every</Text>
                <TextInput
                  style={styles.input}
                  placeholder="1"
                  value={customCycleValue}
                  onChangeText={setCustomCycleValue}
                  keyboardType="number-pad"
                  placeholderTextColor="#B0B9C8"
                />
              </View>
              <View style={styles.customInputHalf}>
                <Text style={styles.label}>Unit</Text>
                <View style={styles.pickerContainer}>
                  <Picker
                    selectedValue={customCycleUnit}
                    onValueChange={setCustomCycleUnit as any}
                    style={styles.picker}
                  >
                    <Picker.Item label="Days" value="days" />
                    <Picker.Item label="Weeks" value="weeks" />
                    <Picker.Item label="Months" value="months" />
                    <Picker.Item label="Years" value="years" />
                  </Picker>
                </View>
              </View>
            </View>
          </View>
        )}

        {/* Cost Field */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Cost (per billing cycle) *</Text>
          <View style={styles.costInputContainer}>
            <Text style={styles.currencySymbol}>{getCurrencySymbol()}</Text>
            <TextInput
              style={styles.costInput}
              placeholder="0.00"
              value={cost}
              onChangeText={setCost}
              keyboardType="decimal-pad"
              placeholderTextColor="#B0B9C8"
            />
          </View>
        </View>

        {/* Activation Date */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Activation Date *</Text>
          <TextInput
            style={styles.input}
            placeholder="YYYY-MM-DD"
            value={activationDate}
            onChangeText={setActivationDate}
            placeholderTextColor="#B0B9C8"
          />
        </View>

        {/* Status Toggle */}
        <View style={styles.formGroup}>
          <View style={styles.toggleRow}>
            <Text style={styles.label}>Status</Text>
            <View style={styles.toggleContainer}>
              <Text
                style={isActive ? styles.toggleActive : styles.toggleInactive}
              >
                {isActive ? "Active" : "Inactive"}
              </Text>
              <Switch
                value={isActive}
                onValueChange={setIsActive}
                trackColor={{ false: "#E5E7EB", true: "#BFE7FF" }}
                thumbColor={isActive ? "#0F6FFF" : "#9CA3AF"}
                style={styles.switch}
              />
            </View>
          </View>
        </View>

        {/* Reminder Toggle */}
        <View style={styles.formGroup}>
          <View style={styles.toggleRow}>
            <Text style={styles.label}>Reminder</Text>
            <View style={styles.toggleContainer}>
              <Text
                style={reminder ? styles.toggleActive : styles.toggleInactive}
              >
                {reminder ? "On" : "Off"}
              </Text>
              <Switch
                value={reminder}
                onValueChange={setReminder}
                trackColor={{ false: "#E5E7EB", true: "#BFE7FF" }}
                thumbColor={reminder ? "#0F6FFF" : "#9CA3AF"}
                style={styles.switch}
              />
            </View>
          </View>
        </View>

        {/* Submit Button */}
        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleAddSubscription}
        >
          <Text style={styles.submitButtonText}>Add Subscription</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF9F3",
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 40,
  },
  kicker: {
    color: "#D97706",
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
  formGroup: {
    marginBottom: 20,
  },
  label: {
    color: "#111827",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
    color: "#111827",
  },
  pickerContainer: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    overflow: "hidden",
  },
  picker: {
    height: 50,
    color: "#111827",
  },
  customBillingContainer: {
    marginBottom: 20,
    marginTop: -8,
  },
  customBillingRow: {
    flexDirection: "row",
    gap: 12,
  },
  customInputHalf: {
    flex: 1,
  },
  iconPreviewRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 10,
  },
  costInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    paddingHorizontal: 12,
    gap: 8,
  },
  currencySymbol: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  costInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 14,
    color: "#111827",
  },
  toggleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  toggleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  toggleActive: {
    fontSize: 12,
    fontWeight: "600",
    color: "#0F6FFF",
  },
  toggleInactive: {
    fontSize: 12,
    fontWeight: "600",
    color: "#9CA3AF",
  },
  switch: {
    marginLeft: 8,
  },
  submitButton: {
    backgroundColor: "#D97706",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 12,
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});
