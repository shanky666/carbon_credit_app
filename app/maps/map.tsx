import {
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function MapScreen() {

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
          SATELLITE INTELLIGENCE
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
          Farm Monitoring 🛰️
        </Text>

        <Text
          style={{
            color: '#dcfce7',
            fontSize: 18,
            lineHeight: 30,
          }}
        >
          AI-powered satellite tracking,
          vegetation monitoring,
          and regenerative land intelligence.
        </Text>

      </View>

      {/* MAP CARD */}

      <View
        style={{
          marginHorizontal: 20,

          marginTop: -20,

          backgroundColor: '#ffffff',

          borderRadius: 40,

          overflow: 'hidden',

          marginBottom: 30,
        }}
      >

        {/* MAP IMAGE */}

        <Image
          source={{
            uri:
              'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa',
          }}

          style={{
            width: '100%',
            height: 300,
          }}
        />

        {/* CONTENT */}

        <View
          style={{
            padding: 24,
          }}
        >

          <Text
            style={{
              color: '#063b3b',
              fontSize: 34,
              fontWeight: '900',
              marginBottom: 12,
            }}
          >
            Live Satellite Feed 🌍
          </Text>

          <Text
            style={{
              color: '#4b5563',
              fontSize: 16,
              lineHeight: 28,
              marginBottom: 24,
            }}
          >
            Real-time AI monitoring of crop health,
            moisture levels,
            vegetation density,
            and sustainability indicators.
          </Text>

          {/* STATS */}

          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              justifyContent:
                'space-between',
            }}
          >

            {[
              ['NDVI Score', '0.84'],

              ['Moisture', '74%'],

              ['Vegetation', 'Healthy'],

              ['AI Status', 'Verified'],
            ].map((item, index) => (

              <View

                key={index}

                style={{
                  width: '48%',

                  backgroundColor:
                    '#f4fff7',

                  borderRadius: 24,

                  padding: 20,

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
                    fontSize: 22,
                    fontWeight: '900',
                  }}
                >
                  {item[1]}
                </Text>

              </View>
            ))}

          </View>

        </View>

      </View>

      {/* AI INSIGHTS */}

      <View
        style={{
          marginHorizontal: 20,

          backgroundColor: '#063b3b',

          borderRadius: 40,

          padding: 28,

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
          AI ANALYSIS
        </Text>

        <Text
          style={{
            color: '#ffffff',
            fontSize: 36,
            fontWeight: '900',
            lineHeight: 46,
            marginBottom: 24,
          }}
        >
          Sustainability Insights 🤖
        </Text>

        {[
          'Strong vegetation density detected.',

          'Water retention improved by 18%.',

          'Carbon sequestration potential is high.',

          'Soil health trending positively.',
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
                fontSize: 20,
                marginRight: 12,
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

      {/* ACTION BUTTON */}

      <View
        style={{
          paddingHorizontal: 20,
          marginBottom: 50,
        }}
      >

        <TouchableOpacity
          style={{
            backgroundColor: '#16a34a',

            height: 72,

            borderRadius: 26,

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
            Generate Satellite Report
          </Text>

        </TouchableOpacity>

      </View>

    </ScrollView>
  );
}