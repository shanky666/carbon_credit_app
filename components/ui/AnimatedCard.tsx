import {
    Pressable,
} from 'react-native';

import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from 'react-native-reanimated';

export default function AnimatedCard({

  children,

  onPress,

}: any) {

  const scale =
    useSharedValue(1);

  const animatedStyle =
    useAnimatedStyle(() => {

      return {

        transform: [
          {
            scale:
              scale.value,
          },
        ],
      };
    });

  return (

    <Pressable

      onPressIn={() => {

        scale.value =
          withSpring(0.96);
      }}

      onPressOut={() => {

        scale.value =
          withSpring(1);
      }}

      onPress={onPress}
    >

      <Animated.View
        style={animatedStyle}
      >
        {children}
      </Animated.View>

    </Pressable>
  );
}