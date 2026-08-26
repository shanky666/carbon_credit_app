import {
    useEffect,
    useState,
} from 'react';

import {
    Animated,
    Text,
    View,
} from 'react-native';

const insights = [

  '🌱 AI detected strong soil carbon potential',

  '📈 Carbon credit forecast increased by 18%',

  '☁️ Climate conditions favorable for farming',

  '🛰️ Satellite vegetation index is healthy',

  '💰 Estimated farmer profit improving',

  '🌍 Sustainability score above regional average',
];

export default function AIInsightsTicker() {

  const [index,
    setIndex] =
    useState(0);

  const [fadeAnim] =
    useState(
      new Animated.Value(0)
    );

  useEffect(() => {

    animate();

    const interval =
      setInterval(() => {

        setIndex(
          prev =>
            (prev + 1)
            % insights.length
        );

      }, 3000);

    return () =>
      clearInterval(interval);

  }, []);

  useEffect(() => {

    animate();

  }, [index]);

  const animate = () => {

    fadeAnim.setValue(0);

    Animated.timing(
      fadeAnim,
      {
        toValue: 1,

        duration: 900,

        useNativeDriver: true,
      }
    ).start();
  };

  return (

    <View
      style={{

        marginHorizontal: 20,

        marginBottom: 30,

        backgroundColor: '#14532d',

        borderRadius: 24,

        paddingVertical: 18,

        paddingHorizontal: 20,
      }}
    >

      <Text
        style={{

          color: '#86efac',

          fontSize: 14,

          fontWeight: '700',

          marginBottom: 10,
        }}
      >
        LIVE AI INSIGHTS
      </Text>

      <Animated.Text
        style={{

          color: '#ffffff',

          fontSize: 18,

          lineHeight: 30,

          opacity: fadeAnim,
        }}
      >
        {insights[index]}
      </Animated.Text>

    </View>
  );
}