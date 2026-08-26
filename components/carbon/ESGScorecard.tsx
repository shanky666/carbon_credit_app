import {
    DimensionValue,
    Text,
    View,
} from 'react-native';

export default function ESGScorecard() {

  const scores = [

    {
      label:
        'Environmental',

      score:
        '94%',

      color:
        '#16a34a',
    },

    {
      label:
        'Social Impact',

      score:
        '91%',

      color:
        '#22c55e',
    },

    {
      label:
        'Governance',

      score:
        '89%',

      color:
        '#4ade80',
    },
  ];

  return (

    <View
      style={{
        paddingHorizontal: 22,
        marginBottom: 40,
      }}
    >

      <Text
        style={{
          color: '#063b3b',
          fontSize: 30,
          fontWeight: '900',
          marginBottom: 12,
        }}
      >
        ESG Impact Scorecard
      </Text>

      <Text
        style={{
          color: '#6b7280',
          fontSize: 16,
          lineHeight: 26,
          marginBottom: 22,
        }}
      >
        Verified sustainability impact
        across environmental,
        social,
        and governance metrics.
      </Text>

      {/* SCORE CARD */}

      <View
        style={{
          backgroundColor: '#ffffff',
          borderRadius: 32,
          padding: 26,
        }}
      >

        {scores.map((item, index) => (

          <View
            key={index}
            style={{
              marginBottom:
                index === scores.length - 1
                  ? 0
                  : 24,
            }}
          >

            {/* TOP */}

            <View
              style={{
                flexDirection: 'row',
                justifyContent:
                  'space-between',

                marginBottom: 12,
              }}
            >

              <Text
                style={{
                  color: '#063b3b',
                  fontSize: 18,
                  fontWeight: '700',
                }}
              >
                {item.label}
              </Text>

              <Text
                style={{
                  color: item.color,
                  fontSize: 20,
                  fontWeight: '900',
                }}
              >
                {item.score}
              </Text>

            </View>

            {/* BAR */}

            <View
              style={{
                height: 12,
                backgroundColor: '#ecfdf5',
                borderRadius: 20,
                overflow: 'hidden',
              }}
            >

              <View
                style={{
                  width: item.score as DimensionValue,
                  height: '100%',
                  backgroundColor: item.color,
                  borderRadius: 20,
                }}
              />

            </View>

          </View>
        ))}

        {/* FOOTER METRICS */}

        <View
          style={{
            marginTop: 28,
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}
        >

          <View
            style={{
              alignItems: 'center',
            }}
          >

            <Text
              style={{
                color: '#16a34a',
                fontSize: 28,
                fontWeight: '900',
                marginBottom: 6,
              }}
            >
              18.4T
            </Text>

            <Text
              style={{
                color: '#6b7280',
              }}
            >
              CO₂ Removed
            </Text>

          </View>

          <View
            style={{
              alignItems: 'center',
            }}
          >

            <Text
              style={{
                color: '#16a34a',
                fontSize: 28,
                fontWeight: '900',
                marginBottom: 6,
              }}
            >
              1,820
            </Text>

            <Text
              style={{
                color: '#6b7280',
              }}
            >
              Farmers
            </Text>

          </View>

          <View
            style={{
              alignItems: 'center',
            }}
          >

            <Text
              style={{
                color: '#16a34a',
                fontSize: 28,
                fontWeight: '900',
                marginBottom: 6,
              }}
            >
              94%
            </Text>

            <Text
              style={{
                color: '#6b7280',
              }}
            >
              AI Score
            </Text>

          </View>

        </View>

      </View>

    </View>
  );
}