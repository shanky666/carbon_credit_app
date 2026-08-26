import {
    ScrollView,
    Text,
    View,
} from 'react-native';

const stages = [

  {
    title:
      'Farm Registration',

    status:
      'Completed',

    desc:
      'Farm details and crop information submitted successfully.',
  },

  {
    title:
      'AI Sustainability Analysis',

    status:
      'Completed',

    desc:
      'AI analyzed soil, irrigation, biodiversity, and sustainability score.',
  },

  {
    title:
      'Satellite Verification',

    status:
      'In Progress',

    desc:
      'Satellite monitoring and GIS verification currently active.',
  },

  {
    title:
      'Government Validation',

    status:
      'Pending',

    desc:
      'Authorized agencies will validate carbon farming practices.',
  },

  {
    title:
      'Carbon Credit Issuance',

    status:
      'Pending',

    desc:
      'Verified reductions will convert into carbon credits.',
  },

  {
    title:
      'Marketplace Trading',

    status:
      'Pending',

    desc:
      'Credits can be sold to ESG buyers and companies.',
  },
];

export default function ProgressScreen() {

  const getColor = (
    status: string
  ) => {

    if (
      status ===
      'Completed'
    ) {
      return '#16a34a';
    }

    if (
      status ===
      'In Progress'
    ) {
      return '#f59e0b';
    }

    return '#9ca3af';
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

            marginBottom: 18,
          }}
        >
          FARMER CARBON JOURNEY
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
          Carbon Progress Tracker 📈
        </Text>

        <Text
          style={{
            color: '#dcfce7',

            fontSize: 18,

            lineHeight: 30,
          }}
        >
          Track your sustainability verification,
          carbon generation,
          and marketplace progress in real time.
        </Text>

      </View>

      {/* OVERVIEW */}

      <View
        style={{
          flexDirection: 'row',

          justifyContent:
            'space-between',

          paddingHorizontal: 20,

          marginTop: -24,

          marginBottom: 30,
        }}
      >

        {[
          ['68%', 'Completion'],

          ['3', 'Stages Done'],

          ['₹12K', 'Projected Income'],
        ].map((item, index) => (

          <View

            key={index}

            style={{
              width: '31%',

              backgroundColor: '#ffffff',

              borderRadius: 28,

              paddingVertical: 24,

              alignItems: 'center',

              elevation: 4,
            }}
          >

            <Text
              style={{
                color: '#16a34a',

                fontSize: 24,

                fontWeight: '900',

                marginBottom: 8,
              }}
            >
              {item[0]}
            </Text>

            <Text
              style={{
                color: '#6b7280',

                fontSize: 12,

                textAlign: 'center',

                fontWeight: '700',
              }}
            >
              {item[1]}
            </Text>

          </View>
        ))}

      </View>

      {/* TIMELINE */}

      <View
        style={{
          paddingHorizontal: 20,
        }}
      >

        <Text
          style={{
            color: '#063b3b',

            fontSize: 34,

            fontWeight: '900',

            marginBottom: 24,
          }}
        >
          Verification Timeline ⚡
        </Text>

        {stages.map((item, index) => (

          <View
            key={index}

            style={{
              flexDirection: 'row',

              marginBottom: 28,
            }}
          >

            {/* LEFT */}

            <View
              style={{
                alignItems: 'center',

                marginRight: 18,
              }}
            >

              <View
                style={{
                  width: 24,
                  height: 24,

                  borderRadius: 12,

                  backgroundColor:
                    getColor(
                      item.status
                    ),
                }}
              />

              {index !==
                stages.length -
                  1 && (

                <View
                  style={{
                    width: 4,

                    flex: 1,

                    backgroundColor:
                      '#d1d5db',

                    marginTop: 4,
                  }}
                />
              )}

            </View>

            {/* CARD */}

            <View
              style={{
                flex: 1,

                backgroundColor:
                  '#ffffff',

                borderRadius: 30,

                padding: 24,
              }}
            >

              <Text
                style={{
                  color: '#063b3b',

                  fontSize: 24,

                  fontWeight: '900',

                  marginBottom: 10,
                }}
              >
                {item.title}
              </Text>

              <View
                style={{
                  alignSelf: 'flex-start',

                  backgroundColor:
                    getColor(
                      item.status
                    ),

                  paddingHorizontal: 14,

                  paddingVertical: 8,

                  borderRadius: 16,

                  marginBottom: 16,
                }}
              >

                <Text
                  style={{
                    color: '#ffffff',

                    fontWeight: '800',
                  }}
                >
                  {item.status}
                </Text>

              </View>

              <Text
                style={{
                  color: '#4b5563',

                  fontSize: 16,

                  lineHeight: 28,
                }}
              >
                {item.desc}
              </Text>

            </View>

          </View>
        ))}

      </View>

      {/* FINAL STATUS */}

      <View
        style={{
          margin: 20,

          backgroundColor: '#063b3b',

          borderRadius: 34,

          padding: 28,

          marginBottom: 60,
        }}
      >

        <Text
          style={{
            color: '#9acd32',

            fontSize: 18,

            marginBottom: 12,
          }}
        >
          AI STATUS REPORT
        </Text>

        <Text
          style={{
            color: '#ffffff',

            fontSize: 34,

            fontWeight: '900',

            lineHeight: 44,

            marginBottom: 20,
          }}
        >
          Sustainability Progress 🌱
        </Text>

        {[
          'Soil health improved by 18%.',

          'Water usage reduced through smart irrigation.',

          'Satellite vegetation index is positive.',

          'Carbon credit eligibility likely within 60 days.',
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
                color: '#9acd32',

                fontSize: 20,

                marginRight: 10,
              }}
            >
              ✓
            </Text>

            <Text
              style={{
                color: '#dcfce7',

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