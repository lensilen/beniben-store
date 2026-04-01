import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../store/cartSlice";

const formatRupiah = (number) => "Rp " + number.toLocaleString("id-ID");

export default function ProductCard({ item }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const cartItem = cartItems.find((i) => i.id === item.id);
  const qtyInCart = cartItem ? cartItem.quantity : 0;

  const handleAdd = () => {
    dispatch(addItem(item));
  };

  return (
    <View style={styles.card}>
      <View style={styles.categoryBadge}>
        <Text style={styles.categoryText}>{item.category}</Text>
      </View>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.price}>{formatRupiah(item.price)}</Text>
      <Text style={styles.stock}>Stok: {item.stock}</Text>

      <View style={styles.footer}>
        {qtyInCart > 0 && (
          <View style={styles.inCartBadge}>
            <Text style={styles.inCartText}>{qtyInCart} di keranjang</Text>
          </View>
        )}
        <TouchableOpacity
          style={styles.addBtn}
          onPress={handleAdd}
          activeOpacity={0.8}
        >
          <Text style={styles.addBtnText}>+ Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  categoryBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#FFF0F1",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginBottom: 8,
  },
  categoryText: {
    fontSize: 11,
    color: "#E63946",
    fontWeight: "600",
  },
  name: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1A1A2E",
    marginBottom: 4,
  },
  price: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#E63946",
    marginBottom: 2,
  },
  stock: {
    fontSize: 12,
    color: "#888",
    marginBottom: 12,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  inCartBadge: {
    backgroundColor: "#E8F5E9",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  inCartText: {
    fontSize: 11,
    color: "#2E7D32",
    fontWeight: "600",
  },
  addBtn: {
    backgroundColor: "#E63946",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginLeft: "auto",
  },
  addBtnText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "700",
  },
});
