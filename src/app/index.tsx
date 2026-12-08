import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { GradientBackground } from '@/components/GradientBackground';
import { HomeHeader } from '@/components/home/HomeHeader';
import { ThemedView } from '@/components/ThemedView';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ThemedView style={styles.container}>
      <GradientBackground />
      <View style={{ paddingTop: insets.top }}>
        <HomeHeader />
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
