import {
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import {
    Ionicons,
} from '@expo/vector-icons';

export default function MarketplaceFilters() {

  const filters = [

    'All',

    'Agriculture',

    'Soil',

    'Forestry',

    'Climate',

    'Verified',
  ];

  return (

    <View
      style={{
        paddingHorizontal: 22,
        marginTop: 24,
        marginBottom: 20,
      }}
    >

      {/* SEARCH */}

      <View
        style={{
          backgroundColor: '#ffffff',
          borderRadius: 20,
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 16,
          height: 58,
          marginBottom: 18,
        }}
      >

        <Ionicons
          name="search"
          size={22}
          color="#6b7280"
        />

        <TextInput
          placeholder="Search carbon projects..."
          placeholderTextColor="#9ca3af"

          style={{
            flex: 1,
            marginLeft: 10,
            fontSize: 16,
          }}
        />

      </View>

      {/* FILTERS */}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
      >

        {filters.map((item, index) => (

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

    </View>
  );
}