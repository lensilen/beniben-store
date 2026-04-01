import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "../store/cartSlice";
import CartItem from "../components/CartItem";

const formatRupiah = (number) => "Rp " + number.toLocaleString("id-ID");

export default function CartScreen() {
  const dispatch = useDispatch();
  const { items, total, itemCount } = useSelector((state) => state.cart);

  const handleClearCart = () => {
    Alert.alert("Kosongkan Keranjang", "Yakin ingin mengosongkan semua item?", [
      { text: "Batal", style: "cancel" },
      {
        text: "Kosongkan",
        style: "destructive",
        onPress: () => dispatch(clearCart()),
      },
    ]);
  };

  const handleCheckout = () => {
    Alert.alert(
      "✅ Checkout Berhasil!",
      `Terima kasih telah berbelanja di BeniBen Store!\nTotal: ${formatRupiah(total)}`,
      [{ text: "OK", onPress: () => dispatch(clearCart()) }],
    );
  };

  // Empty State
  if (items.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyIcon}>🛒</Text>
        <Text style={styles.emptyTitle}>Keranjang Kosong</Text>
        <Text style={styles.emptySub}>
          Yuk, tambahkan produk dari halaman belanja!
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Keranjang Belanja</Text>
        <TouchableOpacity onPress={handleClearCart}>
          <Text style={styles.clearText}>Kosongkan</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <CartItem item={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Total Item</Text>
          <Text style={styles.summaryValue}>{itemCount} pcs</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.totalLabel}>Total Harga</Text>
          <Text style={styles.totalValue}>{formatRupiah(total)}</Text>
        </View>
        <TouchableOpacity
          style={styles.checkoutBtn}
          onPress={handleCheckout}
          activeOpacity={0.85}
        >
          <Text style={styles.checkoutText}>Checkout Sekarang</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F5F5F5",
    paddingHorizontal: 40,
  },
  emptyIcon: {
    fontSize: 72,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1A1A2E",
    marginBottom: 8,
  },
  emptySub: {
    fontSize: 14,
    color: "#888",
    textAlign: "center",
    lineHeight: 21,
  },
  header: {
    backgroundColor: "#E63946",
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
  },
  clearText: {
    color: "#FFD6D9",
    fontSize: 13,
    fontWeight: "600",
  },
  listContent: {
    padding: 14,
    paddingBottom: 24,
  },
  footer: {
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    elevation: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: -3 },
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  summaryLabel: {
    fontSize: 13,
    color: "#888",
  },
  summaryValue: {
    fontSize: 13,
    color: "#555",
    fontWeight: "600",
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#1A1A2E",
  },
  totalValue: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#E63946",
  },
  checkoutBtn: {
    backgroundColor: "#E63946",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 14,
  },
  checkoutText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "bold",
    letterSpacing: 0.5,
  },
});
