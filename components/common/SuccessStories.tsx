import {
    Image,
    ScrollView,
    Text,
    View,
} from 'react-native';

export default function SuccessStories() {

  const stories = [

    {
      name:
        'Ramesh Kumar',

      state:
        'Karnataka',

      image:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e',

      earnings:
        '₹84,000',

      credits:
        '142 Credits',

      story:
        'Improved soil health and increased carbon rewards through regenerative farming.',
    },

    {
      name:
        'Lakshmi Devi',

      state:
        'Tamil Nadu',

      image:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330',

      earnings:
        '₹62,000',

      credits:
        '98 Credits',

      story:
        'Reduced chemical usage and adopted sustainable farming practices.',
    },

    {
      name:
        'Arjun Patil',

      state:
        'Maharashtra',

      image:
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d',

      earnings:
        '₹1.2L',

      credits:
        '186 Credits',

      story:
        'Enhanced regenerative farming systems with AI sustainability guidance.',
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
          Farmer Success Stories
        </Text>

        <Text
          style={{
            color: '#6b7280',
            fontSize: 16,
            lineHeight: 26,
          }}
        >
          Real farmers creating
          sustainability impact
          through regenerative agriculture.
        </Text>

      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingLeft: 22,
        }}
      >

        {stories.map((item, index) => (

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
                height: 220,
              }}
            />

            {/* CONTENT */}

            <View
              style={{
                padding: 22,
              }}
            >

              <Text
                style={{
                  color: '#063b3b',
                  fontSize: 28,
                  fontWeight: '900',
                  marginBottom: 6,
                }}
              >
                {item.name}
              </Text>

              <Text
                style={{
                  color: '#6b7280',
                  marginBottom: 18,
                }}
              >
                📍 {item.state}
              </Text>

              {/* STATS */}

              <View
                style={{
                  flexDirection: 'row',
                  justifyContent:
                    'space-between',

                  marginBottom: 20,
                }}
              >

                <View
                  style={{
                    backgroundColor: '#f0fdf4',
                    borderRadius: 20,
                    padding: 14,
                    width: '48%',
                  }}
                >

                  <Text
                    style={{
                      color: '#6b7280',
                      marginBottom: 6,
                    }}
                  >
                    Earnings
                  </Text>

                  <Text
                    style={{
                      color: '#16a34a',
                      fontWeight: '900',
                      fontSize: 22,
                    }}
                  >
                    {item.earnings}
                  </Text>

                </View>

                <View
                  style={{
                    backgroundColor: '#f0fdf4',
                    borderRadius: 20,
                    padding: 14,
                    width: '48%',
                  }}
                >

                  <Text
                    style={{
                      color: '#6b7280',
                      marginBottom: 6,
                    }}
                  >
                    Credits
                  </Text>

                  <Text
                    style={{
                      color: '#063b3b',
                      fontWeight: '900',
                      fontSize: 20,
                    }}
                  >
                    {item.credits}
                  </Text>

                </View>

              </View>

              {/* STORY */}

              <Text
                style={{
                  color: '#4b5563',
                  fontSize: 16,
                  lineHeight: 28,
                }}
              >
                {item.story}
              </Text>

            </View>

          </View>
        ))}

      </ScrollView>

    </View>
  );
}