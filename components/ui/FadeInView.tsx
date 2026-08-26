import {
    useEffect,
} from 'react';

import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';

export default function FadeInView({

  children,

}: any) {

  const opacity =
    useSharedValue(0);

  const translateY =
    useSharedValue(20);

  useEffect(() => {

    opacity.value =
      withTiming(1, {

        duration: 700,
      });

    translateY.value =
      withTiming(0, {

        duration: 700,
      });

  }, []);

  const animatedStyle =
    useAnimatedStyle(() => {

      return {

        opacity: opacity.value,

        transform: [
          {
            translateY:
              translateY.value,
          },
        ],
      };
    });

  return (

    <Animated.View
      style={animatedStyle}
    >
      {children}
    </Animated.View>
  );
}