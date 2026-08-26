import {
    Image,
    ScrollView,
    Text,
    View,
} from 'react-native';

export default function ClimateInsights() {

  const news = [

    {
      title:
        'Regenerative Agriculture Adoption Growing Across India',

      image:
        'https://images.unsplash.com/photo-1500937386664-56d1dfef3854',

      category:
        'Agriculture',

      time:
        '2h ago',
    },

    {
      title:
        'AI Satellite Systems Improve Carbon Verification',

      image:
        'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa',

      category:
        'Climate AI',

      time:
        '5h ago',
    },

    {
      title:
        'Soil Carbon Credits Gain Investor Attention',

      image:
        'https://images.unsplash.com/photo-1499529112087-3cb3b73cec95',

      category:
        'Marketplace',

      time:
        '1d ago',
    },
  ];

  return (

    <View
      style={{
        marginBottom: 40,
      }}
    >

      <View
        style={{
          paddingHorizontal: 22,
          marginBottom: 18,
        }}
      >

        <Text
          style={{
            color: '#063b3b',
            fontSize: 30,
            fontWeight: '900',
            marginBottom: 10,
          }}
        >
          Climate Insights
        </Text>

        <Text
          style={{
            color: '#6b7280',
            fontSize: 16,
            lineHeight: 26,
          }}
        >
          Latest sustainability,
          carbon market,
          and regenerative agriculture updates.
        </Text>

      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingLeft: 22,
        }}
      >

        {news.map((item, index) => (

          <View

            key={index}

            style={{
              width: 320,
              backgroundColor: '#ffffff',
              borderRadius: 32,
              overflow: 'hidden',
              marginRight: 18,
            }}
          >

            {/* IMAGE */}

            <Image
              source={{
                uri: item.image,
              }}

              style={{
                width: '100%',
                height: 200,
              }}
            />

            {/* CONTENT */}

            <View
              style={{
                padding: 22,
              }}
            >

              {/* TAGS */}

              <View
                style={{
                  flexDirection: 'row',
                  justifyContent:
                    'space-between',

                  marginBottom: 14,
                }}
              >

                <View
                  style={{
                    backgroundColor: '#dcfce7',
                    paddingHorizontal: 14,
                    paddingVertical: 8,
                    borderRadius: 20,
                  }}
                >

                  <Text
                    style={{
                      color: '#16a34a',
                      fontWeight: '700',
                    }}
                  >
                    {item.category}
                  </Text>

                </View>

                <Text
                  style={{
                    color: '#9ca3af',
                  }}
                >
                  {item.time}
                </Text>

              </View>

              {/* TITLE */}

              <Text
                style={{
                  color: '#063b3b',
                  fontSize: 24,
                  fontWeight: '900',
                  lineHeight: 34,
                }}
              >
                {item.title}
              </Text>

            </View>

          </View>
        ))}

      </ScrollView>

    </View>
  );
}