import { StyleSheet, Text, View, useColorScheme, FlatList, Image } from "react-native";
import { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Constants from "expo-constants";
import axios from "axios";

export default function ImageGalleryScreen() {
    const scheme = useColorScheme();
    const isDark = scheme === "dark";

    const styles = StyleSheet.create({
        title: {
            fontSize: 24,
            fontWeight: "bold",
            marginBottom: 20,
            textAlign: "center",
        },
    });

    const Colors = {
        light: {
            background: "#ffffff",
        },
        dark: {
            background: "#000000",
        },
    };

    const GalleryItems = [
        { id: 1, title: "Christmas Image 1", source: require("../../assets/images/christmas/1.jpg") },
        { id: 2, title: "Christmas Image 2", source: require("../../assets/images/christmas/2.jpg") },
        { id: 3, title: "Christmas Image 3", source: require("../../assets/images/christmas/3.jpg") },
        { id: 4, title: "Christmas Image 4", source: require("../../assets/images/christmas/4.jpg") },
    ];

    return (
        <SafeAreaView
            style={{
                flex: 1,
                backgroundColor: isDark ? Colors.dark.background : Colors.light.background,
                paddingTop: Constants.statusBarHeight,
            }}
        >
            <Text style={[styles.title, { color: isDark ? "#ffffff" : "#000000" }]}>Image Gallery</Text>
            <FlatList
                data={GalleryItems}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View
                        style={{ padding: 10, borderBottomWidth: 1, borderBottomColor: isDark ? "#ffffff" : "#000000" }}
                    >
                        <Text style={{ color: isDark ? "#ffffff" : "#000000", fontWeight: "bold" }}>{item.title}</Text>
                        <Image
                            source={item.source}
                            style={{ width: 100, height: 100, marginTop: 10 }}
                            resizeMode="cover"
                        />
                    </View>
                )}
            />
        </SafeAreaView>
    );
}
