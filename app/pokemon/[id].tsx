import { useEffect, useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { api } from "../services/api";

interface props {
    name?: string | null;
}

export default function Pokemon({name}: props) {
    
    const [pokemon, setPokemon] = useState<any>(null);

    useEffect(() => {
        console.log("Nome recebido:", name);
        const loadPokemon = async () => {
            const response = await api.get(`/pokemon/${name}`);
            setPokemon(response.data);
        }; 
        loadPokemon();
    }, [name]);

    if (!pokemon) {
        return <Text>Carregando...</Text>;
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Image
                style={{width: 100, height: 100}}
                source={{uri: pokemon.sprites.front_default}}
                />
            </View>
            <Text style={styles.namePokemon}>{name}</Text>
            <View style={styles.infoPokemon}>
                <View style={styles.info}>
                    <Text style={styles.infoText1}>{pokemon.weight / 10} kg</Text>
                    <Text>Peso</Text>
                </View>
                <View style={styles.info}>
                    <Text style={styles.infoText1}>{pokemon.height / 10} m</Text>
                    <Text>Altura</Text>
                </View>
            </View>
            <Text style={styles.namePokemon}>Evoluções</Text>
                <View style={styles.footer}>
                <View style={styles.footerCardContainer}>
                        <View style={styles.footerCard}>
                            <Image 
                            source={require("../assets/bulbasaur.png")} />
                        </View>
                    <Text>Bulbasaur</Text>
                </View>
                <View style={styles.footerCardContainer}>
                        <View style={styles.footerCard}>
                            <Image 
                            source={require("../assets/bulbasaur.png")} />
                        </View>
                    <Text>Ivysaur</Text>
                </View>
                <View style={styles.footerCardContainer}>
                        <View style={styles.footerCard}>
                            <Image 
                            source={require("../assets/bulbasaur.png")} />
                        </View>
                    <Text>Venusaur</Text>
                </View>
            </View>
        </View>
    );
}

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FFF",
        padding: 25,
    },
    header: {
        backgroundColor: "#F6F6F6",
        alignItems: "center",
        justifyContent: "center",
        padding: 25,
        borderRadius: 5,
    },
    namePokemon: {
        fontSize: 24,
        marginVertical: 20,
        fontWeight: "bold",
    },
    infoPokemon: {
        flexDirection: "row",
        gap: 15,
    },
    info: {
        padding: 25,
        borderWidth: 1,
        borderRadius: 4,
        borderColor: "#F2F2F2",
    },
    infoText1: {
        fontSize: 18,
        fontWeight: "bold",
    },
    footer: {
        flexDirection: "row",
        gap: 15,
        alignItems: "center",
        justifyContent: "space-between",
    },
    footerCardContainer: {
        width: 88,
        height: 88,
    },
    footerCard: {
        backgroundColor: "#F6F6F6",
        padding: 15,
        borderWidth: 1,
        borderColor: "#F2F2F2",
        borderRadius: 4,
    },
});