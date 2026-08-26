import {
    useEffect,
    useRef,
    useState,
} from 'react';

import {
    Animated,
    Text,
    View,
} from 'react-native';

const messages = [

  'Analyzing soil intelligence...',

  'Calculating carbon credits...',

  'Forecasting farmer profitability...',

  'Evaluating sustainability score...',

  'Running AI climate models...',
];

export default function AILoader() {

  const pulse =
    useRef(
      new Animated.Value(1)
    ).current;

  const [index,
    setIndex] =
    useState(0);

  useEffect(() => {

    Animated.loop(

      Animated.sequence([

        Animated.timing(
          pulse,
          {
            toValue: 1.12,

            duration: 900,

            useNativeDriver: true,
          }
        ),

        Animated.timing(
          pulse,
          {
            toValue: 1,

            duration: 900,

            useNativeDriver: true,
          }
        ),
      ])
    ).start();

    const interval =
      setInterval(() => {

        setIndex(
          prev =>
            (prev + 1)
            % messages.length
        );

      }, 1800);

    return () =>
      clearInterval(interval);

  }, []);

  return (

    <View
      style={{

        flex: 1,

        justifyContent: 'center',

        alignItems: 'center',

        backgroundColor: '#14532d',

        padding: 30,
      }}
    >

      <Animated.Text
        style={{

          fontSize: 90,

          transform: [
            {
              scale: pulse,
            },
          ],
        }}
      >
        🌱
      </Animated.Text>

      <Text
        style={{

          color: '#ffffff',

          fontSize: 34,

          fontWeight: '800',

          marginTop: 20,

          marginBottom: 30,

          textAlign: 'center',
        }}
      >
        AI Climate Engine
      </Text>

      <Text
        style={{

          color: '#86efac',

          fontSize: 20,

          textAlign: 'center',

          lineHeight: 34,
        }}
      >
        {messages[index]}
      </Text>

    </View>
  );
}