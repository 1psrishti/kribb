import { useAuth } from "@clerk/expo";
import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

// SHITTY TEMPORARY SIGN OUT CODE!

export default function ProfileScreen() {
    const { signOut } = useAuth();

    const handleSignOut = async () => {
        try {
            await signOut();
            router.replace("/sign-in");
        } catch (error){
            console.error("Error signing out:", error);
        }
    };

    return (
        <View>
            <Text>ProfileScreen</Text>
            <TouchableOpacity onPress={handleSignOut} className="px-6 py-12">
                <Text>Sign Out</Text>
            </TouchableOpacity>
        </View>
    );
}