import React from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Platform,
  ToastAndroid,
  Alert,
} from "react-native";
import { useDispatch } from "react-redux";
import { addItem } from "../store/cartSlice";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function ProductListScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>BeniBen Store</Text>
        <Text style={styles.headerSub}>Belanja kebutuhan harianmu di sini</Text>
      </View>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ProductCard item={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  header: {
    backgroundColor: "#E63946",
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
  },
  headerSub: {
    fontSize: 13,
    color: "#FFD6D9",
    marginTop: 2,
  },
  listContent: {
    padding: 14,
  },
});
