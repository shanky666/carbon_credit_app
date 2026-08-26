import {
  ReactNode,
} from 'react';

import {
  StyleSheet,
  View,
} from 'react-native';

import {
  BlurView,
} from 'expo-blur';

export default function GlassCard({

  children,
}: {
  children: ReactNode;
}) {

  return (

    <View style={styles.shadow}>

      <BlurView
        intensity={35}
        tint="light"
        style={styles.card}
      >

        {children}

      </BlurView>

    </View>
  );
}

const styles = StyleSheet.create({

  shadow: {

    shadowColor: '#16a34a',

    shadowOpacity: 0.25,

    shadowRadius: 18,

    elevation: 8,

    marginBottom: 20,
  },

  card: {

    borderRadius: 30,

    overflow: 'hidden',

    padding: 24,

    backgroundColor:
      'rgba(255,255,255,0.65)',

    borderWidth: 1,

    borderColor:
      'rgba(255,255,255,0.3)',
  },
});