import {
    ScrollView,
    Text,
    View,
} from 'react-native';

export default function MarketTicker() {

  const market = [

    {
      name: 'Rice Carbon',
      price: '₹820',
      growth: '+12%',
    },

    {
      name: 'Soil Credits',
      price: '₹910',
      growth: '+18%',
    },

    {
      name: 'Climate Agro',
      price: '₹760',
      growth: '+9%',
    },
  ];

  return (

    <View
      style={{
        marginBottom: 30,
      }}
    >

      <View
        style={{
          paddingHorizontal: 22,
          marginBottom: 16,
        }}
      >

        <Text
          style={{
            color: '#063b3b',
            fontSize: 30,
            fontWeight: '900',
            marginBottom: 8,
          }}
        >
          Live Carbon Market
        </Text>

      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingLeft: 22,
        }}
      >

        {market.map((item, index) => (

          <View

            key={index}

            style={{
              backgroundColor: '#063b3b',
              borderRadius: 28,
              padding: 22,
              width: 220,
              marginRight: 16,
            }}
          >

            <Text
              style={{
                color: '#9acd32',
                fontSize: 16,
                marginBottom: 10,
              }}
            >
              {item.name}
            </Text>

            <Text
              style={{
                color: '#ffffff',
                fontSize: 34,
                fontWeight: '900',
                marginBottom: 12,
              }}
            >
              {item.price}
            </Text>

            <Text
              style={{
                color: '#9acd32',
                fontWeight: '800',
              }}
            >
              {item.growth}
            </Text>

          </View>
        ))}

      </ScrollView>

    </View>
  );
}