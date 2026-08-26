import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  useState,
} from 'react';

export default function BuyCreditsScreen() {

  const [credits, setCredits] =
    useState('10');

  const creditPrice = 820;

  const total =
    Number(credits) * creditPrice;

  return (

    <ScrollView
      style={{
        flex: 1,
        backgroundColor: '#f4fff7',
      }}

      showsVerticalScrollIndicator={false}
    >

      {/* HERO */}

      <View
        style={{
          backgroundColor: '#063b3b',

          paddingTop: 70,
          paddingBottom: 40,
          paddingHorizontal: 24,

          borderBottomLeftRadius: 40,
          borderBottomRightRadius: 40,
        }}
      >

        <Text
          style={{
            color: '#9acd32',
            fontSize: 18,
            fontWeight: '800',
            marginBottom: 16,
          }}
        >
          VERIFIED PURCHASE
        </Text>

        <Text
          style={{
            color: '#ffffff',
            fontSize: 48,
            fontWeight: '900',
            lineHeight: 58,
            marginBottom: 20,
          }}
        >
          Buy Carbon Credits 💰
        </Text>

        <Text
          style={{
            color: '#dcfce7',
            fontSize: 18,
            lineHeight: 30,
          }}
        >
          Support regenerative agriculture
          and verified climate impact projects.
        </Text>

      </View>

      {/* PURCHASE CARD */}

      <View
        style={{
          backgroundColor: '#ffffff',

          marginHorizontal: 20,

          marginTop: -20,

          borderRadius: 40,

          padding: 26,

          marginBottom: 30,
        }}
      >

        <Text
          style={{
            color: '#063b3b',
            fontSize: 34,
            fontWeight: '900',
            marginBottom: 26,
          }}
        >
          Investment Details
        </Text>

        {/* PROJECT */}

        <View
          style={{
            backgroundColor: '#f4fff7',

            borderRadius: 24,

            padding: 22,

            marginBottom: 28,
          }}
        >

          <Text
            style={{
              color: '#16a34a',
              fontSize: 16,
              fontWeight: '700',
              marginBottom: 10,
            }}
          >
            SELECTED PROJECT
          </Text>

          <Text
            style={{
              color: '#063b3b',
              fontSize: 28,
              fontWeight: '900',
              marginBottom: 10,
            }}
          >
            Rice Carbon Exchange
          </Text>

          <Text
            style={{
              color: '#6b7280',
              fontSize: 16,
            }}
          >
            📍 Mandya, Karnataka
          </Text>

        </View>

        {/* INPUT */}

        <Text
          style={{
            color: '#4b5563',
            fontWeight: '700',
            marginBottom: 12,
          }}
        >
          Number of Credits
        </Text>

        <TextInput
          value={credits}
          onChangeText={setCredits}

          keyboardType="numeric"

          style={{
            backgroundColor: '#f4fff7',

            height: 72,

            borderRadius: 24,

            paddingHorizontal: 20,

            fontSize: 24,

            fontWeight: '900',

            color: '#063b3b',

            marginBottom: 30,
          }}
        />

        {/* SUMMARY */}

        <View
          style={{
            backgroundColor: '#063b3b',

            borderRadius: 30,

            padding: 24,

            marginBottom: 30,
          }}
        >

          <Text
            style={{
              color: '#9acd32',
              fontSize: 16,
              marginBottom: 16,
            }}
          >
            PURCHASE SUMMARY
          </Text>

          {[
            [
              'Price Per Credit',
              '₹820',
            ],

            [
              'Credits',
              credits,
            ],

            [
              'Climate Impact',
              '18.4T CO₂',
            ],

            [
              'Total',
              `₹${total.toLocaleString()}`,
            ],
          ].map((item, index) => (

            <View

              key={index}

              style={{
                flexDirection: 'row',

                justifyContent:
                  'space-between',

                marginBottom: 16,
              }}
            >

              <Text
                style={{
                  color: '#dcfce7',
                  fontSize: 16,
                }}
              >
                {item[0]}
              </Text>

              <Text
                style={{
                  color: '#ffffff',
                  fontSize: 18,
                  fontWeight: '900',
                }}
              >
                {item[1]}
              </Text>

            </View>
          ))}

        </View>

        {/* PAYMENT */}

        <TouchableOpacity
          style={{
            backgroundColor: '#16a34a',

            height: 72,

            borderRadius: 24,

            justifyContent: 'center',
            alignItems: 'center',
          }}
        >

          <Text
            style={{
              color: '#ffffff',
              fontSize: 24,
              fontWeight: '900',
            }}
          >
            Proceed to Payment
          </Text>

        </TouchableOpacity>

      </View>

      {/* BENEFITS */}

      <View
        style={{
          marginHorizontal: 20,

          backgroundColor: '#ffffff',

          borderRadius: 34,

          padding: 24,

          marginBottom: 40,
        }}
      >

        <Text
          style={{
            color: '#063b3b',
            fontSize: 32,
            fontWeight: '900',
            marginBottom: 24,
          }}
        >
          Why Invest? 🌍
        </Text>

        {[
          'Support regenerative farming communities.',

          'Reduce global carbon emissions.',

          'Enable verified climate impact.',

          'Promote sustainable agriculture ecosystems.',
        ].map((item, index) => (

          <View
            key={index}

            style={{
              flexDirection: 'row',

              marginBottom: 18,
            }}
          >

            <Text
              style={{
                color: '#16a34a',
                fontSize: 20,
                marginRight: 10,
              }}
            >
              ✓
            </Text>

            <Text
              style={{
                color: '#4b5563',
                flex: 1,
                fontSize: 16,
                lineHeight: 28,
              }}
            >
              {item}
            </Text>

          </View>
        ))}

      </View>

    </ScrollView>
  );
}