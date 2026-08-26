import {
    ScrollView,
    Text,
    TouchableOpacity,
} from 'react-native';

export default function TopNav() {

  const tabs = [

    'Marketplace',

    'Credits',

    'Projects',

    'Farming',

    'AI',

    'Climate',
  ];

  return (

    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{
        paddingHorizontal: 22,
      }}
    >

      {tabs.map((item, index) => (

        <TouchableOpacity

          key={index}

          style={{
            backgroundColor:
              index === 0
                ? '#16a34a'
                : '#ffffff',

            paddingHorizontal: 20,
            paddingVertical: 12,

            borderRadius: 30,

            marginRight: 12,
          }}
        >

          <Text
            style={{
              color:
                index === 0
                  ? '#ffffff'
                  : '#063b3b',

              fontWeight: '700',
            }}
          >
            {item}
          </Text>

        </TouchableOpacity>
      ))}

    </ScrollView>
  );
}