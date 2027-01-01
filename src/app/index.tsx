import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
export interface Pokemon {
  name: string;
  image: string;
  imageBack: string;
  types: PokemonsTypes[];
}
export interface PokemonsTypes {
  type: {
    name: string;
    url: string;
  };
}
export const colorsByType: Record<string, string> = {
  normal: "#A8A77A",
  fire: "#EE8130",
  water: "#6390F0",
  electric: "#F7D02C",
  grass: "#7AC74C",
  ice: "#96D9D6",
  fighting: "#C22E28",
  poison: "#A33EA1",
  ground: "#E2BF65",
  flying: "#A98FF3",
  psychic: "#F95587",
  bug: "#A6B91A",
  rock: "#B6A136",
  ghost: "#735797",
  dragon: "#6F35FC",
  dark: "#705746",
  steel: "#B7B7CE",
  fairy: "#D685AD",
};
export default function Index() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  useEffect(() => {
    fetchPokemons();
  }, []);
  async function fetchPokemons() {
    try {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon/?limit=20",
      );
      const data = await response.json();
      const detailedPokemons = await Promise.all(
        data.results.map(
          async (pokemon: { name: string; url: string }): Promise<Pokemon> => {
            const res = await fetch(pokemon.url);
            const details = await res.json();
            return {
              name: pokemon.name,
              image: details.sprites.front_default,
              imageBack: details.sprites.back_default,
              types: details.types,
            };
          },
        ),
      );
      setPokemons(detailedPokemons);
      console.log(detailedPokemons);
    } catch (e) {
      console.log(e);
    }
  }
  return (
    <ScrollView
      contentContainerStyle={{
        gap: 16,
        padding: 16,
        flexGrow: 1,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {pokemons.map((pokemon) => (
        <Link
          href={{ pathname: "/details", params: { name: pokemon.name } }}
          key={pokemon.name}
        >
          <View
            style={[
              styles.container,
              {
                backgroundColor: colorsByType[pokemon.types[0].type.name] + 80,
              },
            ]}
          >
            <Text style={styles.name}>{pokemon.name}</Text>
            <Text style={styles.type}>{pokemon.types[0].type.name}</Text>

            <View style={{ flexDirection: "row" }}>
              <Image
                source={{ uri: pokemon.image }}
                style={{ height: 150, width: 150 }}
              />
              <Image
                source={{ uri: pokemon.imageBack }}
                style={{ height: 150, width: 150 }}
              />
            </View>
          </View>
        </Link>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    borderRadius: 20,
  },
  name: {
    fontSize: 28,
    fontWeight: "bold",
  },
  type: {
    fontSize: 20,
    fontWeight: "bold",
    color: "gray",
  },
});
