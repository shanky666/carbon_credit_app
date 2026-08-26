import {
    useEffect,
    useState,
} from 'react';

import {
    Text,
    View,
} from 'react-native';

export default function GlobalImpact() {

  const [trees,
    setTrees] =
    useState(120420);

  const [carbon,
    setCarbon] =
    useState(8450);

  const [farmers,
    setFarmers] =
    useState(1820);

  useEffect(() => {

    const interval =
      setInterval(() => {

        setTrees(
          prev =>
            prev +
            Math.floor(
              Math.random() * 4
            )
        );

        setCarbon(
          prev =>
            prev +
            Math.floor(
              Math.random() * 2
            )
        );

        setFarmers(
          prev =>
            prev + 1
        );

      }, 3000);

    return () =>
      clearInterval(interval);

  }, []);

  return (

    <View
      style={{

        marginHorizontal: 20,

        marginBottom: 30,

        backgroundColor: '#14532d',

        borderRadius: 36,

        padding: 30,
      }}
    >

      <Text
        style={{

          color: '#86efac',

          fontSize: 16,

          fontWeight: '700',

          marginBottom: 14,
        }}
      >
        LIVE GLOBAL IMPACT
      </Text>

      <Text
        style={{

          color: '#ffffff',

          fontSize: 34,

          fontWeight: '900',

          marginBottom: 30,
        }}
      >
        Climate Impact Network 🌍
      </Text>

      {/* TREES */}

      <View
        style={{
          marginBottom: 24,
        }}
      >

        <Text
          style={{
            color: '#bbf7d0',
            marginBottom: 6,
          }}
        >
          Trees Equivalent
        </Text>

        <Text
          style={{
            color: '#ffffff',
            fontSize: 38,
            fontWeight: '800',
          }}
        >
          {trees.toLocaleString()}
        </Text>

      </View>

      {/* CARBON */}

      <View
        style={{
          marginBottom: 24,
        }}
      >

        <Text
          style={{
            color: '#bbf7d0',
            marginBottom: 6,
          }}
        >
          Tonnes CO₂ Removed
        </Text>

        <Text
          style={{
            color: '#ffffff',
            fontSize: 38,
            fontWeight: '800',
          }}
        >
          {carbon.toLocaleString()}
        </Text>

      </View>

      {/* FARMERS */}

      <View>

        <Text
          style={{
            color: '#bbf7d0',
            marginBottom: 6,
          }}
        >
          Farmers Supported
        </Text>

        <Text
          style={{
            color: '#ffffff',
            fontSize: 38,
            fontWeight: '800',
          }}
        >
          {farmers.toLocaleString()}
        </Text>

      </View>

    </View>
  );
}