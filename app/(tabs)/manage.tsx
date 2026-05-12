import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import { useState } from "react";
import {
    Modal,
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

const ICON_MAP: Record<string, string> = {
  netflix: "play-circle-outline",
  spotify: "musical-notes-outline",
  adobe: "layers-outline",
  hulu: "tv-outline",
  prime: "shopping-outline",
  youtube: "logo-youtube",
  amazon: "cart-outline",
  disney: "film-outline",
  apple: "logo-apple",
  default: "cube-outline",
};

const APP_ICON_OPTIONS = [
  { label: "Netflix", value: "netflix" },
  { label: "Spotify", value: "spotify" },
  { label: "Adobe", value: "adobe" },
  { label: "YouTube", value: "youtube" },
  { label: "Amazon", value: "amazon" },
  { label: "Disney+", value: "disney" },
  { label: "Hulu", value: "hulu" },
  { label: "Apple", value: "apple" },
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return "?";
  }

  const first = parts[0]?.[0] ?? "";
  const second = parts[1]?.[0] ?? parts[0]?.[1] ?? "";
  return `${first}${second}`.toUpperCase();
}

function isKnownAppIcon(value?: string) {
  return Boolean(value && ICON_MAP[value]);
}

export default function ManageScreen() {
  const { subscriptions, updateSubscription, deleteSubscription } =
    useSubscriptions();
  const { getCurrencySymbol } = useSettings();
  const [selectedSub, setSelectedSub] = useState<Subscription | null>(null);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editName, setEditName] = useState("");
  const [editIconType, setEditIconType] = useState<IconType>("initials");
  const [editIconValue, setEditIconValue] = useState("netflix");
  const [editEmojiValue, setEditEmojiValue] = useState("🎬");
  const [editCost, setEditCost] = useState("");
  const [editBillingCycle, setEditBillingCycle] = useState<
    "daily" | "weekly" | "monthly" | "yearly" | "custom"
  >("monthly");
  const [editCustomCycleValue, setEditCustomCycleValue] = useState("1");
  const [editCustomCycleUnit, setEditCustomCycleUnit] = useState<
    "days" | "weeks" | "months" | "years"
  >("months");
  const [editStatus, setEditStatus] = useState<"active" | "inactive">("active");
  const [editReminder, setEditReminder] = useState(true);

  const handleEditSubscription = (sub: Subscription) => {
    setSelectedSub(sub);
    setEditName(sub.name);
    setEditIconType(sub.iconType ?? "initials");
    setEditIconValue(sub.iconValue ?? "netflix");
    setEditEmojiValue(sub.iconValue ?? "🎬");
    setEditCost(sub.cost.toString());
    setEditBillingCycle(sub.billingCycle);
    setEditCustomCycleValue((sub.customCycleValue ?? 1).toString());
    setEditCustomCycleUnit(sub.customCycleUnit ?? "months");
    setEditStatus(sub.status);
    setEditReminder(sub.reminder);
    setEditModalVisible(true);
  };

  const handleSaveEdit = () => {
    if (!selectedSub || !editName.trim() || !editCost.trim()) {
      alert("Please fill in all required fields");
      return;
    }

    if (
      editBillingCycle === "custom" &&
      (!editCustomCycleValue.trim() || Number(editCustomCycleValue) <= 0)
    ) {
      alert("Please enter a valid custom billing cycle value");
      return;
    }

    const updated: Subscription = {
      ...selectedSub,
      name: editName,
      iconType: editIconType,
      iconValue:
        editIconType === "app"
          ? editIconValue
          : editIconType === "emoji"
            ? editEmojiValue
            : undefined,
      cost: parseFloat(editCost),
      billingCycle: editBillingCycle,
      customCycleValue:
        editBillingCycle === "custom"
          ? parseInt(editCustomCycleValue, 10)
          : undefined,
      customCycleUnit:
        editBillingCycle === "custom" ? editCustomCycleUnit : undefined,
      status: editStatus,
      reminder: editReminder,
    };

    updateSubscription(selectedSub.id, updated);
    setEditModalVisible(false);
    setSelectedSub(null);
  };

  const handleToggleStatus = (sub: Subscription) => {
    const updated = {
      ...sub,
      status: sub.status === "active" ? "inactive" : ("active" as const),
    };
    updateSubscription(sub.id, updated);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.kicker}>Your plans</Text>
        <Text style={styles.title}>Manage</Text>

        {subscriptions.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="cube-outline" size={48} color="#D1D5DB" />
            <Text style={styles.emptyText}>No subscriptions yet</Text>
            <Text style={styles.emptySubtext}>
              Add one from the Add tab to get started
            </Text>
          </View>
        ) : (
          <View style={styles.cardsList}>
            {subscriptions.map((sub) => (
              <TouchableOpacity
                key={sub.id}
                style={styles.card}
                onPress={() => handleEditSubscription(sub)}
              >
                {/* Icon */}
                <View style={styles.cardLeft}>
                  <View style={styles.iconContainer}>
                    {sub.iconType === "emoji" && sub.iconValue ? (
                      <Text style={styles.emojiIcon}>{sub.iconValue}</Text>
                    ) : sub.iconType === "app" &&
                      isKnownAppIcon(sub.iconValue) ? (
                      <Ionicons
                        name={ICON_MAP[sub.iconValue as keyof typeof ICON_MAP]}
                        size={32}
                        color="#0F6FFF"
                      />
                    ) : (
                      <Text style={styles.initialsIcon}>
                        {getInitials(sub.name)}
                      </Text>
                    )}
                  </View>
                  <View style={styles.cardInfo}>
                    <Text style={styles.subName}>{sub.name}</Text>
                    <Text style={styles.subCost}>
                      {getCurrencySymbol()}
                      {sub.cost.toFixed(2)} / {sub.billingCycle}
                    </Text>
                  </View>
                </View>

                {/* Actions */}
                <View style={styles.cardRight}>
                  <Switch
                    value={sub.status === "active"}
                    onValueChange={() => handleToggleStatus(sub)}
                    trackColor={{ false: "#E5E7EB", true: "#BFE7FF" }}
                    thumbColor={sub.status === "active" ? "#0F6FFF" : "#9CA3AF"}
                  />
                  <TouchableOpacity
                    onPress={() => {
                      deleteSubscription(sub.id);
                      alert(`${sub.name} deleted`);
                    }}
                    style={styles.deleteButton}
                  >
                    <Ionicons name="trash-outline" size={20} color="#EF4444" />
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Edit Modal */}
      <Modal
        visible={editModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setEditModalVisible(false)}
      >
        <SafeAreaView style={styles.modalContainer}>
          <ScrollView contentContainerStyle={styles.modalContent}>
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={() => setEditModalVisible(false)}>
                <Ionicons name="close-outline" size={28} color="#111827" />
              </TouchableOpacity>
              <Text style={styles.modalTitle}>Edit Subscription</Text>
              <View style={{ width: 28 }} />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Name</Text>
              <TextInput
                style={styles.input}
                value={editName}
                onChangeText={setEditName}
                placeholderTextColor="#B0B9C8"
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Cost</Text>
              <View style={styles.costInputContainer}>
                <Text style={styles.currencySymbol}>{getCurrencySymbol()}</Text>
                <TextInput
                  style={styles.costInput}
                  value={editCost}
                  onChangeText={setEditCost}
                  keyboardType="decimal-pad"
                  placeholderTextColor="#B0B9C8"
                />
              </View>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Subscription Icon</Text>
              <View style={styles.pickerContainer}>
                <Picker
                  selectedValue={editIconType}
                  onValueChange={(value) => setEditIconType(value as IconType)}
                  style={styles.picker}
                >
                  <Picker.Item label="Use initials" value="initials" />
                  <Picker.Item label="Pick app icon" value="app" />
                  <Picker.Item label="Use emoji" value="emoji" />
                </Picker>
              </View>
            </View>

            {editIconType === "app" && (
              <View style={styles.formGroup}>
                <Text style={styles.label}>App Icon</Text>
                <View style={styles.pickerContainer}>
                  <Picker
                    selectedValue={editIconValue}
                    onValueChange={setEditIconValue}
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

            {editIconType === "emoji" && (
              <View style={styles.formGroup}>
                <Text style={styles.label}>Emoji Icon</Text>
                <TextInput
                  style={styles.input}
                  value={editEmojiValue}
                  onChangeText={setEditEmojiValue}
                  placeholder="Tap the emoji keyboard and choose one"
                  placeholderTextColor="#B0B9C8"
                />
              </View>
            )}

            <View style={styles.formGroup}>
              <Text style={styles.label}>Billing Cycle</Text>
              <View style={styles.pickerContainer}>
                <Picker
                  selectedValue={editBillingCycle}
                  onValueChange={(value) =>
                    setEditBillingCycle(
                      value as
                        | "daily"
                        | "weekly"
                        | "monthly"
                        | "yearly"
                        | "custom",
                    )
                  }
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

            {editBillingCycle === "custom" && (
              <View style={styles.customBillingContainer}>
                <View style={styles.customBillingRow}>
                  <View style={styles.customInputHalf}>
                    <Text style={styles.label}>Every</Text>
                    <TextInput
                      style={styles.input}
                      placeholder="1"
                      value={editCustomCycleValue}
                      onChangeText={setEditCustomCycleValue}
                      keyboardType="number-pad"
                      placeholderTextColor="#B0B9C8"
                    />
                  </View>
                  <View style={styles.customInputHalf}>
                    <Text style={styles.label}>Unit</Text>
                    <View style={styles.pickerContainer}>
                      <Picker
                        selectedValue={editCustomCycleUnit}
                        onValueChange={(value) =>
                          setEditCustomCycleUnit(
                            value as "days" | "weeks" | "months" | "years",
                          )
                        }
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

            <View style={styles.formGroup}>
              <View style={styles.toggleRow}>
                <Text style={styles.label}>Status</Text>
                <View style={styles.toggleContainer}>
                  <Text
                    style={
                      editStatus === "active"
                        ? styles.toggleActive
                        : styles.toggleInactive
                    }
                  >
                    {editStatus === "active" ? "Active" : "Inactive"}
                  </Text>
                  <Switch
                    value={editStatus === "active"}
                    onValueChange={(value) =>
                      setEditStatus(value ? "active" : "inactive")
                    }
                    trackColor={{ false: "#E5E7EB", true: "#BFE7FF" }}
                    thumbColor={editStatus === "active" ? "#0F6FFF" : "#9CA3AF"}
                    style={styles.switch}
                  />
                </View>
              </View>
            </View>

            <View style={styles.formGroup}>
              <View style={styles.toggleRow}>
                <Text style={styles.label}>Reminder</Text>
                <View style={styles.toggleContainer}>
                  <Text
                    style={
                      editReminder ? styles.toggleActive : styles.toggleInactive
                    }
                  >
                    {editReminder ? "On" : "Off"}
                  </Text>
                  <Switch
                    value={editReminder}
                    onValueChange={setEditReminder}
                    trackColor={{ false: "#E5E7EB", true: "#BFE7FF" }}
                    thumbColor={editReminder ? "#0F6FFF" : "#9CA3AF"}
                    style={styles.switch}
                  />
                </View>
              </View>
            </View>

            <TouchableOpacity
              style={styles.saveButton}
              onPress={handleSaveEdit}
            >
              <Text style={styles.saveButtonText}>Save Changes</Text>
            </TouchableOpacity>
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3FCF7",
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 40,
  },
  kicker: {
    color: "#16825D",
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
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginTop: 12,
  },
  emptySubtext: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 4,
  },
  cardsList: {
    gap: 12,
  },
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  cardLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#E0EBFF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  initialsIcon: {
    fontSize: 16,
    fontWeight: "800",
    color: "#0F6FFF",
  },
  emojiIcon: {
    fontSize: 24,
  },
  cardInfo: {
    flex: 1,
  },
  subName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
  },
  subCost: {
    fontSize: 12,
    color: "#6B7280",
  },
  cardRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  deleteButton: {
    padding: 8,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "#F3FCF7",
  },
  modalContent: {
    padding: 24,
    paddingBottom: 40,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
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
    color: "#16825D",
  },
  toggleInactive: {
    fontSize: 12,
    fontWeight: "600",
    color: "#9CA3AF",
  },
  switch: {
    marginLeft: 8,
  },
  saveButton: {
    backgroundColor: "#16825D",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 24,
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});
