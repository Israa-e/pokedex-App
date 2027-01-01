import { Image } from 'expo-image';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Pokeball } from '@/components/ui/pokeball';

const SPRITES = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon';

interface Props {
  id: number;
  size: number;
  /** Omit when the surrounding element already names the Pokémon. */
  label?: string;
}

/** Official transparent artwork, then the basic sprite, then a Poké Ball placeholder. */
function Artwork({ id, size, label }: Props) {
  const sources = [`${SPRITES}/other/official-artwork/${id}.png`, `${SPRITES}/${id}.png`];
  const [attempt, setAttempt] = useState(0);
  const [loaded, setLoaded] = useState(false);

  if (attempt >= sources.length) {
    return (
      <View
        accessible={!!label}
        accessibilityLabel={label && `${label} (no artwork)`}
        style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center', opacity: 0.35 }}>
        <Pokeball size={size * 0.6} />
      </View>
    );
  }
  return (
    <View style={{ width: size, height: size }}>
      {/* Faint placeholder while the artwork downloads. */}
      {!loaded && (
        <View style={styles.placeholder}>
          <Pokeball size={size * 0.45} />
        </View>
      )}
      <Image
        source={sources[attempt]}
        style={{ width: size, height: size }}
        contentFit="contain"
        cachePolicy="memory-disk"
        transition={150}
        accessible={!!label}
        accessibilityLabel={label}
        alt={label ?? ''}
        onLoad={() => setLoaded(true)}
        onError={() => setAttempt((n) => n + 1)}
      />
    </View>
  );
}

// Keyed by id so a recycled list cell restarts the fallback chain.
export const PokemonArtwork = (props: Props) => <Artwork key={props.id} {...props} />;

const styles = StyleSheet.create({
  placeholder: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center', opacity: 0.2 },
});
