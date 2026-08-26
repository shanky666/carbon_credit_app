import {
    ScrollView,
    Text,
    View,
} from 'react-native';

export default function Achievements() {

  const badges = [

    {
      icon: '🌍',

      title:
        'Carbon Saver',

      level:
        'Gold Badge',
    },

    {
      icon: '🌱',

      title:
        'Soil Restorer',

      level:
        'Verified Impact',
    },

    {
      icon: '💧',

      title:
        'Water Protector',

      level:
        'AI Certified',
    },

    {
      icon: '🏆',

      title:
        'Climate Leader',

      level:
        'Top Performer',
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
          Sustainability Achievements
        </Text>

        <Text
          style={{
            color: '#6b7280',
            fontSize: 16,
            lineHeight: 26,
          }}
        >
          Verified regenerative farming
          milestones and sustainability impact badges.
        </Text>

      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingLeft: 22,
        }}
      >

        {badges.map((item, index) => (

          <View

            key={index}

            style={{
              width: 220,
              backgroundColor: '#ffffff',
              borderRadius: 30,
              padding: 24,
              marginRight: 16,
              alignItems: 'center',
            }}
          >

            {/* ICON */}

            <View
              style={{
                width: 90,
                height: 90,
                borderRadius: 45,
                backgroundColor: '#ecfdf5',

                justifyContent: 'center',
                alignItems: 'center',

                marginBottom: 20,
              }}
            >

              <Text
                style={{
                  fontSize: 42,
                }}
              >
                {item.icon}
              </Text>

            </View>

            {/* TITLE */}

            <Text
              style={{
                color: '#063b3b',
                fontSize: 22,
                fontWeight: '900',
                textAlign: 'center',
                marginBottom: 10,
              }}
            >
              {item.title}
            </Text>

            {/* LEVEL */}

            <View
              style={{
                backgroundColor: '#16a34a',
                paddingHorizontal: 16,
                paddingVertical: 10,
                borderRadius: 20,
              }}
            >

              <Text
                style={{
                  color: '#ffffff',
                  fontWeight: '800',
                }}
              >
                {item.level}
              </Text>

            </View>

          </View>
        ))}

      </ScrollView>

    </View>
  );
}