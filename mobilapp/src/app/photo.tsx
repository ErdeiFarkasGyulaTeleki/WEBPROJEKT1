import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { View, Button, Image, StyleSheet, Alert, Text } from "react-native";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    image: {
        width: 200,
        height: 200,
        marginTop: 20,
    },
});

export default function Photo() {
    const [imageUri, setImageUri] = useState<string | null>(null);

    const takePhoto = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (status !== "granted") {
            Alert.alert("Permission Denied", "You need to grant permission to access the media library.");
            return;
        }

        const result = await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            aspect: [4, 3],
        });

        if (!result.canceled && result.assets.length > 0) {
            setImageUri(result.assets[0].uri);
        }
    };

    const pickImage = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (status !== "granted") {
            Alert.alert("Permission Denied", "You need to grant permission to access the media library.");
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            allowsEditing: true,
            aspect: [4, 3],
        });

        if (!result.canceled && result.assets.length > 0) {
            setImageUri(result.assets[0].uri);
        }
    };

    return (
        <View style={styles.container}>
            <Button title="Take a Photo" onPress={takePhoto} />
            <Button title="Pick an Image" onPress={pickImage} />
            <Text style={{ marginTop: 10 }}>{imageUri ? "Photo taken!" : "No photo taken yet."}</Text>
            {imageUri && <Image source={{ uri: imageUri }} style={styles.image} />}
            <Button
                title="Feltöltés"
                disabled={!imageUri}
                onPress={() => Alert.alert("Feltöltés", "A kép feltöltése folyamatban...")}
            />
        </View>
    );
}
