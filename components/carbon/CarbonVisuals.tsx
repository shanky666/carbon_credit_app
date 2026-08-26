import {
    Text,
    View,
} from 'react-native';

export default function CarbonVisuals() {

  const cards = [

    {
      title:
        'Carbon Growth',

      value:
        '+28%',

      subtitle:
        'Yearly Increase',

      icon:
        '📈',
    },

    {
      title:
        'CO₂ Removed',

      value:
        '18.4T',

      subtitle:
        'Verified Impact',

      icon:
        '🌍',
    },

    {
      title:
        'Soil Health',

      value:
        '94%',

      subtitle:
        'AI Sustainability',

      icon:
        '🌱',
    },

    {
      title:
        'Water Saved',

      value:
        '42K L',

      subtitle:
        'Climate Efficiency',

      icon:
        '💧',
    },
  ];

  return (

    <View
      style={{
        paddingHorizontal: 22,
        marginBottom: 32,
      }}
    >

      <Text
        style={{
          color: '#063b3b',
          fontSize: 30,
          fontWeight: '900',
          marginBottom: 20,
        }}
      >
        Climate Intelligence
      </Text>

      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
        }}
      >

        {cards.map((item, index) => (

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
                marginBottom: 16,
              }}
            >
              {item.icon}
            </Text>

            <Text
              style={{
                color: '#6b7280',
                marginBottom: 8,
              }}
            >
              {item.title}
            </Text>

            <Text
              style={{
                color: '#063b3b',
                fontSize: 30,
                fontWeight: '900',
                marginBottom: 8,
              }}
            >
              {item.value}
            </Text>

            <Text
              style={{
                color: '#16a34a',
                fontWeight: '700',
              }}
            >
              {item.subtitle}
            </Text>

          </View>
        ))}

      </View>

    </View>
  );
}