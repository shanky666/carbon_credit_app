import {
    ScrollView,
    Text,
    View,
} from 'react-native';

export default function CarbonEducation() {

  const cards = [

    {
      icon: '🌍',

      title:
        'What is a Carbon Credit?',

      text:
        '1 carbon credit equals the reduction or removal of 1 tonne of CO₂ emissions.',
    },

    {
      icon: '💰',

      title:
        'How Farmers Earn',

      text:
        'Farmers receive rewards through verified regenerative farming practices.',
    },

    {
      icon: '🛰️',

      title:
        'AI Verification',

      text:
        'Satellite imagery and AI systems monitor sustainability performance.',
    },

    {
      icon: '🌱',

      title:
        'Climate Impact',

      text:
        'Improved soil health helps reduce emissions and restore ecosystems.',
    },
  ];

  return (

    <View
      style={{
        marginBottom: 34,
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
          Learn Carbon Credits
        </Text>

        <Text
          style={{
            color: '#6b7280',
            fontSize: 16,
            lineHeight: 26,
          }}
        >
          Understand regenerative agriculture,
          sustainability rewards,
          and climate-smart farming.
        </Text>

      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingLeft: 22,
        }}
      >

        {cards.map((item, index) => (

          <View

            key={index}

            style={{
              width: 280,
              backgroundColor: '#ffffff',
              borderRadius: 30,
              padding: 24,
              marginRight: 18,
            }}
          >

            <Text
              style={{
                fontSize: 42,
                marginBottom: 18,
              }}
            >
              {item.icon}
            </Text>

            <Text
              style={{
                color: '#063b3b',
                fontSize: 24,
                fontWeight: '900',
                marginBottom: 14,
                lineHeight: 32,
              }}
            >
              {item.title}
            </Text>

            <Text
              style={{
                color: '#4b5563',
                fontSize: 16,
                lineHeight: 28,
              }}
            >
              {item.text}
            </Text>

          </View>
        ))}

      </ScrollView>

    </View>
  );
}