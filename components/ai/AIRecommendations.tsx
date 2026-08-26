import {
    Text,
    View,
} from 'react-native';

export default function AIRecommendations() {

  const recommendations = [

    {
      icon: '🌾',

      title:
        'Crop Recommendation',

      value:
        'Millets',

      text:
        'AI suggests climate-resilient crops with lower water usage.',
    },

    {
      icon: '💧',

      title:
        'Water Optimization',

      value:
        '-18% Usage',

      text:
        'Improved irrigation scheduling can reduce water consumption.',
    },

    {
      icon: '🌱',

      title:
        'Carbon Increase',

      value:
        '+24% Potential',

      text:
        'Organic soil practices can improve carbon sequestration.',
    },

    {
      icon: '🛰️',

      title:
        'Satellite Insight',

      value:
        'Healthy Vegetation',

      text:
        'NDVI monitoring indicates stable vegetation performance.',
    },
  ];

  return (

    <View
      style={{
        paddingHorizontal: 22,
        marginBottom: 40,
      }}
    >

      <View
        style={{
          backgroundColor: '#063b3b',
          borderRadius: 34,
          padding: 28,
        }}
      >

        {/* HEADER */}

        <Text
          style={{
            color: '#9acd32',
            fontSize: 16,
            marginBottom: 10,
          }}
        >
          AI SUSTAINABILITY ENGINE
        </Text>

        <Text
          style={{
            color: '#ffffff',
            fontSize: 34,
            fontWeight: '900',
            marginBottom: 18,
            lineHeight: 42,
          }}
        >
          Smart Farming Recommendations 🤖
        </Text>

        <Text
          style={{
            color: '#dcfce7',
            fontSize: 16,
            lineHeight: 28,
            marginBottom: 28,
          }}
        >
          AI-powered sustainability insights
          for regenerative agriculture
          and carbon optimization.
        </Text>

        {/* RECOMMENDATION BLOCKS */}

        {recommendations.map((item, index) => (

          <View

            key={index}

            style={{
              backgroundColor:
                'rgba(255,255,255,0.08)',

              borderRadius: 24,

              padding: 20,
              marginBottom: 18,
            }}
          >

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginBottom: 14,
              }}
            >

              <Text
                style={{
                  fontSize: 30,
                  marginRight: 14,
                }}
              >
                {item.icon}
              </Text>

              <View
                style={{
                  flex: 1,
                }}
              >

                <Text
                  style={{
                    color: '#9acd32',
                    marginBottom: 4,
                  }}
                >
                  {item.title}
                </Text>

                <Text
                  style={{
                    color: '#ffffff',
                    fontSize: 24,
                    fontWeight: '900',
                  }}
                >
                  {item.value}
                </Text>

              </View>

            </View>

            <Text
              style={{
                color: '#dcfce7',
                fontSize: 15,
                lineHeight: 26,
              }}
            >
              {item.text}
            </Text>

          </View>
        ))}

      </View>

    </View>
  );
}