import {
    Text,
    View,
} from 'react-native';

export default function FarmerBenefits() {

  const benefits = [

    {
      icon: '💰',

      title:
        'Earn Additional Income',

      text:
        'Generate revenue through verified agricultural carbon credits.',
    },

    {
      icon: '🌱',

      title:
        'Improve Soil Health',

      text:
        'Regenerative farming increases organic carbon and soil fertility.',
    },

    {
      icon: '💧',

      title:
        'Better Water Retention',

      text:
        'Climate-smart practices improve moisture conservation.',
    },

    {
      icon: '🛰️',

      title:
        'AI Monitoring',

      text:
        'Satellite and AI systems provide sustainability intelligence.',
    },

    {
      icon: '🌍',

      title:
        'Reduce Emissions',

      text:
        'Lower agricultural emissions while improving climate resilience.',
    },

    {
      icon: '📈',

      title:
        'Long-Term Sustainability',

      text:
        'Build stronger regenerative farming ecosystems over time.',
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
        Farmer Benefits
      </Text>

      <Text
        style={{
          color: '#6b7280',
          fontSize: 16,
          lineHeight: 26,
          marginBottom: 22,
        }}
      >
        Empowering regenerative agriculture
        through sustainability,
        AI intelligence,
        and carbon rewards.
      </Text>

      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
        }}
      >

        {benefits.map((item, index) => (

          <View

            key={index}

            style={{
              width: '48%',
              backgroundColor: '#ffffff',
              borderRadius: 28,
              padding: 22,
              marginBottom: 18,
            }}
          >

            <Text
              style={{
                fontSize: 34,
                marginBottom: 14,
              }}
            >
              {item.icon}
            </Text>

            <Text
              style={{
                color: '#063b3b',
                fontSize: 20,
                fontWeight: '800',
                marginBottom: 10,
              }}
            >
              {item.title}
            </Text>

            <Text
              style={{
                color: '#4b5563',
                fontSize: 15,
                lineHeight: 24,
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