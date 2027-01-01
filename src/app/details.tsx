import { Stack, useLocalSearchParams } from "expo-router";
import { StackScreen } from "expo-router/build/layouts/stack-utils/StackScreen.js";
import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { Pokemon } from ".";

export default function Details() {
  const params = useLocalSearchParams();

  useEffect(() => {}, []);
  async function FetchPokemonDetailsByName(name: string) {
    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase}`,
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
    } catch (e) {
      console.log(e);
    }
  }
  return (
    <>
<Stack.Screen  options={{title:params.name as string}}/>
    <ScrollView
      contentContainerStyle={{
        gap: 16,
        padding: 16,
      }}
    >
        
    </ScrollView>
    </>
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
