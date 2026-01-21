import React, { useState } from 'react';
import {
    StatusBar,
    View,
    Button,
    Text,
    TextInput,
    Alert,
    ToastAndroid,
    Platform
} from 'react-native';

const Edit = ({ navigation, route }) => {

    const [name, setName] = useState(route.params.name);
    const [pic, setPic] = useState(route.params.pic);

    const showToast = (msg) => {
        if (Platform.OS === "android") {
            ToastAndroid.show(msg, ToastAndroid.SHORT);
        } else {
            Alert.alert("Info", msg);
        }
    };

    const updateCard = () => {
        fetch(
            "https://onlinecardappwebservice-vr14.onrender.com/updatecard/" + route.params.id,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: name,
                    pic: pic
                })
            }
        )
            .then(() => {
                showToast("Card updated successfully");
                navigation.navigate("Home");
            })
            .catch(() => {
                Alert.alert("Error", "Unable to update card");
            });
    };

    const deleteCard = () => {
        Alert.alert(
            "Are you sure?",
            "This action cannot be undone",
            [
                { text: "NO", style: "cancel" },
                {
                    text: "YES",
                    onPress: () => {
                        fetch(
                            "https://onlinecardappwebservice-vr14.onrender.com/deletecard/" + route.params.id,
                            { method: "DELETE" }
                        )
                            .then(() => {
                                showToast("Card deleted successfully");
                                navigation.navigate("Home");
                            });
                    }
                }
            ]
        );
    };

    return (
        <View style={{ padding: 10 }}>
            <StatusBar />

            <Text>Card Name:</Text>
            <TextInput
                style={{ borderWidth: 1, marginBottom: 10 }}
                value={name}
                onChangeText={setName}
            />

            <Text>Card Pic URL:</Text>
            <TextInput
                style={{ borderWidth: 1, marginBottom: 20 }}
                value={pic}
                onChangeText={setPic}
            />

            <Button title="Update" onPress={updateCard} />

            <Text> </Text>

            <Button title="Delete" color="red" onPress={deleteCard} />
        </View>
    );
};

export default Edit;
