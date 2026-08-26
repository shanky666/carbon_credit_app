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

export default function FieldScreen() {

  const [crop, setCrop] =
    useState('Rice');

  const [farmType, setFarmType] =
    useState('Organic Farming');

  const [acres, setAcres] =
    useState('8');

  const [profit, setProfit] =
    useState('₹2.8L');

  const [credits, setCredits] =
    useState('68');

  const [co2, setCo2] =
    useState('24T');

  const [score, setScore] =
    useState('A+');

  const analyzeFarm = () => {

    const acresNum =
      Number(acres);

    if (
      crop === 'Rice' &&
      farmType === 'Organic Farming'
    ) {

      setProfit(
        `₹${(acresNum * 35000)
          .toLocaleString()}`
      );

      setCredits(
        `${acresNum * 8}`
      );

      setCo2(
        `${acresNum * 3}T`
      );

      setScore('A+');
    }

    else if (
      crop === 'Millets'
    ) {

      setProfit(
        `₹${(acresNum * 28000)
          .toLocaleString()}`
      );

      setCredits(
        `${acresNum * 6}`
      );

      setCo2(
        `${acresNum * 2}T`
      );

      setScore('A');
    }

    else {

      setProfit(
        `₹${(acresNum * 22000)
          .toLocaleString()}`
      );

      setCredits(
        `${acresNum * 4}`
      );

      setCo2(
        `${acresNum * 1.5}T`
      );

      setScore('B');
    }
  };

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
          AI FARM INTELLIGENCE
        </Text>

        <Text
          style={{
            color: '#ffffff',
            fontSize: 46,
            fontWeight: '900',
            lineHeight: 56,
            marginBottom: 20,
          }}
        >
          Smart Farm Analysis 🌾
        </Text>

        <Text
          style={{
            color: '#dcfce7',
            fontSize: 18,
            lineHeight: 30,
          }}
        >
          Analyze crop profitability,
          carbon credits,
          sustainability score,
          and climate impact.
        </Text>

      </View>

      {/* FORM */}

      <View
        style={{
          backgroundColor: '#ffffff',

          marginHorizontal: 20,
          marginTop: -20,

          borderRadius: 40,

          padding: 24,

          marginBottom: 30,
        }}
      >

        <Text
          style={{
            color: '#063b3b',
            fontSize: 38,
            fontWeight: '900',
            marginBottom: 30,
          }}
        >
          Farm Details
        </Text>

        {/* CROP */}

        <Text
          style={{
            color: '#4b5563',
            fontWeight: '700',
            marginBottom: 12,
          }}
        >
          Crop Type
        </Text>

        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            marginBottom: 26,
          }}
        >

          {[
            'Rice',
            'Wheat',
            'Millets',
            'Sugarcane',
          ].map((item) => (

            <TouchableOpacity

              key={item}

              onPress={() =>
                setCrop(item)
              }

              style={{
                backgroundColor:
                  crop === item
                    ? '#16a34a'
                    : '#f4fff7',

                paddingHorizontal: 18,
                paddingVertical: 12,

                borderRadius: 20,

                marginRight: 10,
                marginBottom: 10,
              }}
            >

              <Text
                style={{
                  color:
                    crop === item
                      ? '#ffffff'
                      : '#063b3b',

                  fontWeight: '800',
                }}
              >
                {item}
              </Text>

            </TouchableOpacity>
          ))}

        </View>

        {/* FARM TYPE */}

        <Text
          style={{
            color: '#4b5563',
            fontWeight: '700',
            marginBottom: 12,
          }}
        >
          Farming Method
        </Text>

        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            marginBottom: 30,
          }}
        >

          {[
            'Organic Farming',

            'Natural Farming',

            'Integrated Farming',
          ].map((item) => (

            <TouchableOpacity

              key={item}

              onPress={() =>
                setFarmType(item)
              }

              style={{
                backgroundColor:
                  farmType === item
                    ? '#063b3b'
                    : '#f4fff7',

                paddingHorizontal: 18,
                paddingVertical: 12,

                borderRadius: 20,

                marginRight: 10,
                marginBottom: 10,
              }}
            >

              <Text
                style={{
                  color:
                    farmType === item
                      ? '#ffffff'
                      : '#063b3b',

                  fontWeight: '800',
                }}
              >
                {item}
              </Text>

            </TouchableOpacity>
          ))}

        </View>

        {/* ACRES */}

        <Text
          style={{
            color: '#4b5563',
            fontWeight: '700',
            marginBottom: 12,
          }}
        >
          Land Area (Acres)
        </Text>

        <TextInput
          value={acres}
          onChangeText={setAcres}

          keyboardType="numeric"

          style={{
            backgroundColor: '#f4fff7',

            height: 70,

            borderRadius: 22,

            paddingHorizontal: 20,

            fontSize: 22,

            fontWeight: '800',

            color: '#063b3b',

            marginBottom: 36,
          }}
        />

        {/* BUTTON */}

        <TouchableOpacity

          onPress={analyzeFarm}

          style={{
            backgroundColor: '#16a34a',

            height: 70,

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
            Analyze Farm
          </Text>

        </TouchableOpacity>

      </View>

      {/* RESULTS */}

      <View
        style={{
          marginHorizontal: 20,

          backgroundColor: '#063b3b',

          borderRadius: 40,

          padding: 26,

          marginBottom: 30,
        }}
      >

        <Text
          style={{
            color: '#9acd32',
            fontSize: 16,
            marginBottom: 10,
          }}
        >
          AI ANALYSIS REPORT
        </Text>

        <Text
          style={{
            color: '#ffffff',
            fontSize: 38,
            fontWeight: '900',
            marginBottom: 26,
          }}
        >
          Farm Insights 🌍
        </Text>

        {/* GRID */}

        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent:
              'space-between',
          }}
        >

          {[
            ['Expected Profit', profit],

            ['Carbon Credits', credits],

            ['CO₂ Removed', co2],

            ['AI Grade', score],
          ].map((item, index) => (

            <View

              key={index}

              style={{
                width: '48%',

                backgroundColor:
                  'rgba(255,255,255,0.08)',

                borderRadius: 24,

                padding: 20,

                marginBottom: 16,
              }}
            >

              <Text
                style={{
                  color: '#9acd32',
                  marginBottom: 10,
                }}
              >
                {item[0]}
              </Text>

              <Text
                style={{
                  color: '#ffffff',
                  fontSize: 26,
                  fontWeight: '900',
                }}
              >
                {item[1]}
              </Text>

            </View>
          ))}

        </View>

      </View>

      {/* POSITIVES */}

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
          AI Recommendations 🤖
        </Text>

        {[
          'Strong carbon sequestration potential.',

          'Good profitability for regenerative farming.',

          'Soil health can improve by 24%.',

          'Eligible for sustainability incentives.',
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