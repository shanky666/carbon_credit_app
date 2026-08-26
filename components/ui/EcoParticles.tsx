import { useEffect, useRef } from 'react';

import {
    Animated,
    Dimensions,
    View,
} from 'react-native';

const {
  width,
  height,
} = Dimensions.get('window');

export default function EcoParticles() {

  const particles =
    Array.from({ length: 12 });

  return (

    <View
      pointerEvents="none"
      style={{
        position: 'absolute',
        width,
        height,
      }}
    >

      {particles.map(
        (_, index) => (

          <Particle
            key={index}
            delay={index * 400}
          />
        )
      )}

    </View>
  );
}

function Particle({
  delay,
}: {
  delay: number;
}) {

  const translateY =
    useRef(
      new Animated.Value(height)
    ).current;

  const opacity =
    useRef(
      new Animated.Value(0)
    ).current;

  useEffect(() => {

    Animated.loop(

      Animated.sequence([

        Animated.parallel([

          Animated.timing(
            translateY,
            {
              toValue: -100,

              duration: 7000,

              delay,

              useNativeDriver: true,
            }
          ),

          Animated.sequence([

            Animated.timing(
              opacity,
              {
                toValue: 0.5,

                duration: 2000,

                useNativeDriver: true,
              }
            ),

            Animated.timing(
              opacity,
              {
                toValue: 0,

                duration: 2000,

                useNativeDriver: true,
              }
            ),
          ]),
        ]),
      ])
    ).start();

  }, []);

  return (

    <Animated.View

      style={{

        position: 'absolute',

        width: 12,

        height: 12,

        borderRadius: 100,

        backgroundColor: '#4ade80',

        left:
          Math.random() * width,

        opacity,

        transform: [
          {
            translateY,
          },
        ],
      }}
    />
  );
}