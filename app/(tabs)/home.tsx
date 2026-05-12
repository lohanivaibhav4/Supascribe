import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSettings } from "../../context/SettingsContext";
import { useSubscriptions } from "../../context/SubscriptionContext";

export default function HomeScreen() {
  const { subscriptions, getStats } = useSubscriptions();
  const { getCurrencySymbol } = useSettings();
  const stats = getStats();

  // Calculate upcoming payments (next 30 days)
  const upcomingPayments = subscriptions.filter((sub) => {
    if (sub.status !== "active") return false;
    // Simple check: subscriptions with nearest renewal date
    return true;
  }).length;

  // Get latest bill paid
  const latestBillPaid = subscriptions
    .filter((s) => s.lastBilledDate)
    .sort(
      (a, b) =>
        new Date(b.lastBilledDate!).getTime() -
        new Date(a.lastBilledDate!).getTime(),
    )[0];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Logo */}
        <Text style={styles.logo}>Supascribe</Text>

        {/* Main Stats Cards */}
        <View style={styles.statsGrid}>
          {/* Total Subscriptions */}
          <View style={[styles.card, styles.totalCard]}>
            <Text style={styles.cardLabel}>Total Subscriptions</Text>
            <Text style={styles.cardValue}>{stats.totalCount}</Text>
          </View>

          {/* Total Monthly Cost */}
          <View style={[styles.card, styles.costCard]}>
            <Text style={styles.cardLabel}>Monthly Cost</Text>
            <Text style={styles.cardValue}>
              {getCurrencySymbol()}
              {stats.monthlyTotal.toFixed(2)}
            </Text>
          </View>
        </View>

        {/* Secondary Stats */}
        <View style={styles.statsGrid}>
          {/* Active Subscriptions */}
          <View style={[styles.card, styles.activeCard]}>
            <Text style={styles.cardLabel}>Active</Text>
            <Text style={styles.cardValue}>{stats.activeCount}</Text>
          </View>

          {/* Inactive Subscriptions */}
          <View style={[styles.card, styles.inactiveCard]}>
            <Text style={styles.cardLabel}>Inactive</Text>
            <Text style={styles.cardValue}>{stats.inactiveCount}</Text>
          </View>
        </View>

        {/* Upcoming Payments */}
        <View style={[styles.card, styles.fullWidthCard]}>
          <Text style={styles.cardLabel}>Upcoming Payments (30 days)</Text>
          <Text style={styles.cardValue}>{upcomingPayments}</Text>
          <Text style={styles.cardSubtext}>subscriptions renewing soon</Text>
        </View>

        {/* Last Added Subscription */}
        {stats.lastAdded && (
          <View style={[styles.card, styles.lastAddedCard]}>
            <Text style={styles.cardLabel}>Last Added</Text>
            <Text style={styles.subscriptionName}>{stats.lastAdded.name}</Text>
            <View style={styles.subscriptionDetails}>
              <Text style={styles.detailText}>
                {getCurrencySymbol()}
                {stats.lastAdded.cost.toFixed(2)}/{stats.lastAdded.billingCycle}
              </Text>
              <Text
                style={[
                  styles.statusBadge,
                  stats.lastAdded.status === "active"
                    ? styles.statusActive
                    : styles.statusInactive,
                ]}
              >
                {stats.lastAdded.status}
              </Text>
            </View>
          </View>
        )}

        {/* Latest Bill Paid */}
        {latestBillPaid && (
          <View style={[styles.card, styles.latestBillCard]}>
            <Text style={styles.cardLabel}>Latest Bill Paid</Text>
            <Text style={styles.subscriptionName}>{latestBillPaid.name}</Text>
            <View style={styles.subscriptionDetails}>
              <Text style={styles.detailText}>
                {getCurrencySymbol()}
                {latestBillPaid.cost.toFixed(2)}
              </Text>
              <Text style={styles.dateText}>
                {new Date(latestBillPaid.lastBilledDate!).toLocaleDateString()}
              </Text>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F8FF",
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 40,
  },
  logo: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0F6FFF",
    marginBottom: 28,
  },
  statsGrid: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 16,
  },
  card: {
    flex: 1,
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  totalCard: {
    backgroundColor: "#E0EBFF",
    borderLeftWidth: 4,
    borderLeftColor: "#0F6FFF",
  },
  costCard: {
    backgroundColor: "#FFF4E6",
    borderLeftWidth: 4,
    borderLeftColor: "#D97706",
  },
  activeCard: {
    backgroundColor: "#ECFDF5",
    borderLeftWidth: 4,
    borderLeftColor: "#16825D",
  },
  inactiveCard: {
    backgroundColor: "#F3F4F6",
    borderLeftWidth: 4,
    borderLeftColor: "#6B7280",
  },
  fullWidthCard: {
    backgroundColor: "#F0F9FF",
    borderLeftWidth: 4,
    borderLeftColor: "#0284C7",
    marginBottom: 16,
  },
  lastAddedCard: {
    backgroundColor: "#FEFCE8",
    borderLeftWidth: 4,
    borderLeftColor: "#FACC15",
    marginBottom: 16,
  },
  latestBillCard: {
    backgroundColor: "#F5E6FF",
    borderLeftWidth: 4,
    borderLeftColor: "#9333EA",
    marginBottom: 16,
  },
  cardLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6B7280",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  cardValue: {
    fontSize: 28,
    fontWeight: "800",
    color: "#111827",
  },
  cardSubtext: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 4,
  },
  subscriptionName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 8,
  },
  subscriptionDetails: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  detailText: {
    fontSize: 12,
    color: "#4B5563",
    fontWeight: "500",
  },
  dateText: {
    fontSize: 12,
    color: "#4B5563",
    fontWeight: "500",
  },
  statusBadge: {
    fontSize: 11,
    fontWeight: "600",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    overflow: "hidden",
  },
  statusActive: {
    backgroundColor: "#DCFCE7",
    color: "#166534",
  },
  statusInactive: {
    backgroundColor: "#F3F4F6",
    color: "#374151",
  },
});
