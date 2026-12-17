import { NativeTabs } from "expo-router/native-tabs";
import { useColorScheme } from "react-native";

import { Colors } from "@/constants/theme";

export default function AppTabs() {
    const scheme = useColorScheme();
    const colors = Colors[scheme === "dark" ? "dark" : "light"];

    return (
        <NativeTabs
            backgroundColor={colors.background}
            indicatorColor={colors.backgroundElement}
            labelStyle={{ selected: { color: colors.text } }}
        >
            <NativeTabs.Trigger name="index">
                <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
                <NativeTabs.Trigger.Icon
                    sf={{ default: "house", selected: "house.fill" }}
                    md="home"
                    src={require("@/assets/images/tabIcons/home.png")}
                    renderingMode="template"
                />
            </NativeTabs.Trigger>

            <NativeTabs.Trigger name="products">
                <NativeTabs.Trigger.Label>Products</NativeTabs.Trigger.Label>
                <NativeTabs.Trigger.Icon sf={{ default: "bag", selected: "bag.fill" }} md="shopping_bag" />
            </NativeTabs.Trigger>

            <NativeTabs.Trigger name="image-gallery">
                <NativeTabs.Trigger.Label>Gallery</NativeTabs.Trigger.Label>
                <NativeTabs.Trigger.Icon sf={{ default: "photo", selected: "photo.fill" }} md="photo" />
            </NativeTabs.Trigger>

            <NativeTabs.Trigger name="photo">
                <NativeTabs.Trigger.Label>Photo</NativeTabs.Trigger.Label>
                <NativeTabs.Trigger.Icon sf={{ default: "camera", selected: "camera.fill" }} md="camera_alt" />
            </NativeTabs.Trigger>
        </NativeTabs>
    );
}
