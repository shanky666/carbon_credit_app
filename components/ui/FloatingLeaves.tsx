import {
  Animated,
  Dimensions,
  View,
} from 'react-native';

import {
  useEffect,
  useRef,
} from 'react';

const { width, height } =
  Dimensions.get('window');

export default function FloatingLeaves() {

  const animations = [...Array(8)].map(() =>
    useRef(
      new Animated.Value(0)
    ).current
  );

  useEffect(() => {

    animations.forEach((anim, index) => {

      Animated.loop(

        Animated.sequence([

          Animated.timing(anim, {

            toValue: 1,

            duration:
              4000 + index * 500,

            useNativeDriver: true,
          }),

          Animated.timing(anim, {

            toValue: 0,

            duration:
              4000 + index * 500,

            useNativeDriver: true,
          }),
        ])
      ).start();
    });

  }, []);

  return (

    <View
      pointerEvents="none"

      style={{
        position: 'absolute',

        width,
        height,

        zIndex: -1,
      }}
    >

      {animations.map((anim, index) => {

        const translateY =
          anim.interpolate({

            inputRange: [0, 1],

            outputRange: [
              height,
              -100,
            ],
          });

        const translateX =
          anim.interpolate({

            inputRange: [0, 1],

            outputRange: [
              index * 40,
              index * 60 + 50,
            ],
          });

        const opacity =
          anim.interpolate({

            inputRange: [0, 0.5, 1],

            outputRange: [
              0,
              0.25,
              0,
            ],
          });

        return (

          <Animated.Text

            key={index}

            style={{

              position: 'absolute',

              fontSize:
                22 + index,

              transform: [
                { translateY },
                { translateX },
              ],

              opacity,
            }}
          >
            🌿
          </Animated.Text>
        );
      })}

    </View>
  );
}