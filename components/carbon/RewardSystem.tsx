import {
    Text,
    View,
} from 'react-native';

export default function RewardSystem() {

  const rewards = [

    {
      title:
        'Carbon Measured',

      value:
        '+18.4T',

      icon:
        '🌍',

      text:
        'Verified increase in soil carbon through regenerative farming.',
    },

    {
      title:
        'Farmer Reward',

      value:
        '₹84,000',

      icon:
        '💰',

      text:
        'Financial rewards based on verified carbon sequestration.',
    },

    {
      title:
        'AI Verification',

      value:
        '94%',

      icon:
        '🧠',

      text:
        'Satellite and AI systems validate sustainability impact.',
    },

    {
      title:
        'Regenerative Bonus',

      value:
        '+30%',

      icon:
        '🌱',

      text:
        'Bonus rewards for improved regenerative farming practices.',
    },
  ];

  return (

    <View
      style={{
        paddingHorizontal: 22,
        marginBottom: 30,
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
        Reward System
      </Text>

      {rewards.map((item, index) => (

        <View

          key={index}

          style={{
            backgroundColor: '#ffffff',
            borderRadius: 28,
            padding: 24,
            marginBottom: 18,
          }}
        >

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginBottom: 16,
            }}
          >

            <Text
              style={{
                fontSize: 34,
                marginRight: 14,
              }}
            >
              {item.icon}
            </Text>

            <View>

              <Text
                style={{
                  color: '#6b7280',
                  marginBottom: 4,
                }}
              >
                {item.title}
              </Text>

              <Text
                style={{
                  color: '#063b3b',
                  fontSize: 30,
                  fontWeight: '900',
                }}
              >
                {item.value}
              </Text>

            </View>

          </View>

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

    </View>
  );
}