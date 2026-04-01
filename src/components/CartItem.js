import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useDispatch } from "react-redux";
import { removeItem, updateQuantity } from "../store/cartSlice";

const formatRupiah = (number) => "Rp " + number.toLocaleString("id-ID");

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  const handleRemove = () => {
    Alert.alert("Hapus Produk", `Hapus "${item.name}" dari keranjang?`, [
      { text: "Batal", style: "cancel" },
      {
        text: "Hapus",
        style: "destructive",
        onPress: () => dispatch(removeItem(item.id)),
      },
    ]);
  };

  return (
    <View style={styles.card}>
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>{formatRupiah(item.price)}</Text>
        <Text style={styles.subtotal}>
          Subtotal: {formatRupiah(item.price * item.quantity)}
        </Text>

        {/* Quantity +/- */}
        <View style={styles.qtyRow}>
          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() =>
              dispatch(
                updateQuantity({ id: item.id, quantity: item.quantity - 1 }),
              )
            }
            disabled={item.quantity <= 1}
          >
            <Text
              style={[styles.qtyBtnText, item.quantity <= 1 && styles.disabled]}
            >
              −
            </Text>
          </TouchableOpacity>
          <Text style={styles.qtyValue}>{item.quantity}</Text>
          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() =>
              dispatch(
                updateQuantity({ id: item.id, quantity: item.quantity + 1 }),
              )
            }
          >
            <Text style={styles.qtyBtnText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity style={styles.deleteBtn} onPress={handleRemove}>
        <Text style={styles.deleteBtnText}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1A1A2E",
    marginBottom: 4,
  },
  price: {
    fontSize: 13,
    color: "#E63946",
    fontWeight: "600",
    marginBottom: 2,
  },
  subtotal: {
    fontSize: 12,
    color: "#555",
    marginBottom: 10,
  },
  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  qtyBtn: {
    width: 30,
    height: 30,
    borderRadius: 6,
    backgroundColor: "#F0F0F0",
    alignItems: "center",
    justifyContent: "center",
  },
  qtyBtnText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#E63946",
  },
  disabled: {
    color: "#CCC",
  },
  qtyValue: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#1A1A2E",
    minWidth: 24,
    textAlign: "center",
  },
  deleteBtn: {
    padding: 8,
    marginLeft: 8,
  },
  deleteBtnText: {
    fontSize: 22,
  },
});
