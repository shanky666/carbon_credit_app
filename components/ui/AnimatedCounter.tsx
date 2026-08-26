import {
    useEffect,
    useRef,
    useState,
} from 'react';

import {
    Animated,
    Text,
} from 'react-native';

export default function AnimatedCounter({

  value,

  suffix = '',

  color = '#16a34a',

  size = 38,
}: {

  value: number;

  suffix?: string;

  color?: string;

  size?: number;
}) {

  const animatedValue =
    useRef(
      new Animated.Value(0)
    ).current;

  const [displayValue,
    setDisplayValue] =
    useState(0);

  useEffect(() => {

    Animated.timing(
      animatedValue,
      {
        toValue: value,

        duration: 1800,

        useNativeDriver: false,
      }
    ).start();

    const listener =
      animatedValue.addListener(
        ({ value }) => {

          setDisplayValue(
            Math.floor(value)
          );
        }
      );

    return () => {

      animatedValue.removeListener(
        listener
      );
    };

  }, [value]);

  return (

    <Text
      style={{

        fontSize: size,

        fontWeight: '800',

        color,
      }}
    >

      {displayValue}
      {suffix}

    </Text>
  );
}