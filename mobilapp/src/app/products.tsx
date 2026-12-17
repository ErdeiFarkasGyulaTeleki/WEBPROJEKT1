import { StyleSheet, Text, View, useColorScheme, FlatList, Image } from "react-native";
import { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Constants from "expo-constants";
import axios from "axios";

import { Colors } from "@/constants/theme";

const PRODUCTS_URL = "https://dummyjson.com/products?limit=20";

type Product = {
    id: number;
    title: string;
    description: string;
    thumbnail: string;
    price: number;
};

export default function ProductsScreen() {
    const scheme = useColorScheme();
    const isDark = scheme === "dark";

    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get(PRODUCTS_URL);
                setProducts(response.data.products);
            } catch (error) {
                console.error("Error fetching products:", error);
            }
        };

        fetchProducts();
    }, []);

    return (
        <SafeAreaView
            style={{
                flex: 1,
                backgroundColor: isDark ? Colors.dark.background : Colors.light.background,
                paddingTop: Constants.statusBarHeight,
            }}
        >
            <Text style={[styles.title, { color: isDark ? "#ffffff" : "#000000" }]}>Products Screen</Text>
            <FlatList
                data={products}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View
                        style={{ padding: 10, borderBottomWidth: 1, borderBottomColor: isDark ? "#ffffff" : "#000000" }}
                    >
                        <Text style={{ color: isDark ? "#ffffff" : "#000000", fontWeight: "bold" }}>{item.title}</Text>
                        <Text style={{ color: isDark ? "#ffffff" : "#000000" }}>{item.description}</Text>
                        <Image
                            source={{ uri: item.thumbnail }}
                            style={{ width: 100, height: 100, marginTop: 10 }}
                            resizeMode="cover"
                        />
                        <Text style={{ color: isDark ? "#ffffff" : "#000000" }}>${item.price.toFixed(2)}</Text>
                    </View>
                )}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
    },
});
