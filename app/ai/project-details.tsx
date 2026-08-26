import {
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  useRouter,
} from 'expo-router';

export default function ProjectDetailsScreen() {

  const router = useRouter();

  return (

    <ScrollView
      style={{
        flex: 1,
        backgroundColor: '#f4fff7',
      }}
      showsVerticalScrollIndicator={false}
    >

      {/* HERO IMAGE */}

      <View
        style={{
          height: 360,
        }}
      >

        <Image
          source={{
            uri:
              'https://images.unsplash.com/photo-1500937386664-56d1dfef3854',
          }}

          style={{
            width: '100%',
            height: '100%',
          }}
        />

        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,

            backgroundColor:
              'rgba(6,59,59,0.45)',

            justifyContent: 'flex-end',
            padding: 24,
          }}
        >

          <Text
            style={{
              color: '#9acd32',
              fontSize: 16,
              fontWeight: '700',
              marginBottom: 10,
            }}
          >
            VERIFIED AGRICULTURE PROJECT
          </Text>

          <Text
            style={{
              color: '#ffffff',
              fontSize: 40,
              fontWeight: '900',
              lineHeight: 50,
              marginBottom: 16,
            }}
          >
            Rice Carbon
            Exchange 🌾
          </Text>

          <Text
            style={{
              color: '#dcfce7',
              fontSize: 18,
              lineHeight: 30,
            }}
          >
            Regenerative farming initiative
            focused on carbon sequestration,
            soil restoration,
            and sustainable agriculture.
          </Text>

        </View>

      </View>

      {/* CONTENT */}

      <View
        style={{
          padding: 22,
          paddingBottom: 120,
        }}
      >

        {/* SCORE */}

        <View
          style={{
            backgroundColor: '#16a34a',
            borderRadius: 34,
            padding: 30,
            marginTop: -50,
            marginBottom: 26,
          }}
        >

          <Text
            style={{
              color: '#dcfce7',
              fontSize: 16,
              marginBottom: 10,
            }}
          >
            AI SUSTAINABILITY SCORE
          </Text>

          <Text
            style={{
              color: '#ffffff',
              fontSize: 74,
              fontWeight: '900',
              marginBottom: 12,
            }}
          >
            A+
          </Text>

          <Text
            style={{
              color: '#ffffff',
              fontSize: 20,
            }}
          >
            High-impact verified project
          </Text>

        </View>

        {/* QUICK METRICS */}

        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            marginBottom: 28,
          }}
        >

          {[
            ['Price', '₹820'],
            ['Credits', '2,400'],
            ['CO₂ Removed', '18.4T'],
            ['Duration', '5 Years'],
          ].map((item, index) => (

            <View

              key={index}

              style={{
                width: '48%',
                backgroundColor: '#ffffff',
                borderRadius: 24,
                padding: 22,
                marginBottom: 16,
              }}
            >

              <Text
                style={{
                  color: '#6b7280',
                  marginBottom: 10,
                }}
              >
                {item[0]}
              </Text>

              <Text
                style={{
                  color: '#063b3b',
                  fontSize: 24,
                  fontWeight: '900',
                }}
              >
                {item[1]}
              </Text>

            </View>
          ))}

        </View>

        {/* WHAT IS CARBON CREDIT */}

        <View
          style={{
            backgroundColor: '#ffffff',
            borderRadius: 30,
            padding: 26,
            marginBottom: 24,
          }}
        >

          <Text
            style={{
              color: '#063b3b',
              fontSize: 28,
              fontWeight: '900',
              marginBottom: 18,
            }}
          >
            What is a Carbon Credit?
          </Text>

          <Text
            style={{
              color: '#4b5563',
              fontSize: 17,
              lineHeight: 30,
            }}
          >
            One carbon credit represents
            the reduction or removal of
            one tonne of CO₂ emissions.
            Farmers earn rewards through
            regenerative agriculture and
            sustainable land management.
          </Text>

        </View>

        {/* REWARD SYSTEM */}

        <View
          style={{
            backgroundColor: '#063b3b',
            borderRadius: 30,
            padding: 26,
            marginBottom: 24,
          }}
        >

          <Text
            style={{
              color: '#ffffff',
              fontSize: 28,
              fontWeight: '900',
              marginBottom: 22,
            }}
          >
            Reward System 💰
          </Text>

          {[
            'Farmers receive rewards for increasing soil carbon.',

            'AI systems verify regenerative farming impact.',

            'Credits are converted into CO₂ value.',

            'Verified projects receive sustainability bonuses.',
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
                  color: '#9acd32',
                  fontSize: 18,
                  marginRight: 12,
                }}
              >
                ✓
              </Text>

              <Text
                style={{
                  color: '#dcfce7',
                  flex: 1,
                  fontSize: 17,
                  lineHeight: 28,
                }}
              >
                {item}
              </Text>

            </View>
          ))}

        </View>

        {/* REGENERATIVE FARMING */}

        <View
          style={{
            backgroundColor: '#ffffff',
            borderRadius: 30,
            padding: 26,
            marginBottom: 28,
          }}
        >

          <Text
            style={{
              color: '#063b3b',
              fontSize: 28,
              fontWeight: '900',
              marginBottom: 18,
            }}
          >
            Why Regenerative Farming?
          </Text>

          {[
            'Improves soil fertility',

            'Increases biodiversity',

            'Enhances water retention',

            'Reduces greenhouse emissions',
          ].map((item, index) => (

            <View
              key={index}
              style={{
                flexDirection: 'row',
                marginBottom: 16,
              }}
            >

              <Text
                style={{
                  color: '#16a34a',
                  fontSize: 18,
                  marginRight: 10,
                }}
              >
                🌱
              </Text>

              <Text
                style={{
                  color: '#4b5563',
                  fontSize: 17,
                }}
              >
                {item}
              </Text>

            </View>
          ))}

        </View>

        {/* BUY BUTTON */}

        <TouchableOpacity

          onPress={() =>
            router.push('/carbon/buy-credits')
          }

          style={{
            backgroundColor: '#16a34a',
            borderRadius: 26,
            paddingVertical: 22,
            alignItems: 'center',
          }}
        >

          <Text
            style={{
              color: '#ffffff',
              fontSize: 22,
              fontWeight: '900',
            }}
          >
            Buy Verified Credits
          </Text>

        </TouchableOpacity>

      </View>

    </ScrollView>
  );
}