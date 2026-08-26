import {
    Text,
    View,
} from 'react-native';

export default function Partners() {

  const partners = [

    'Climate AI',

    'AgriChain',

    'SoilTech',

    'GreenEarth',

    'CarbonX',

    'EcoVerify',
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
        Trusted Ecosystem
      </Text>

      <Text
        style={{
          color: '#6b7280',
          fontSize: 16,
          lineHeight: 26,
          marginBottom: 22,
        }}
      >
        AI verification,
        sustainability intelligence,
        and climate-focused ecosystem partners.
      </Text>

      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
        }}
      >

        {partners.map((item, index) => (

          <View

            key={index}

            style={{
              width: '48%',
              backgroundColor: '#ffffff',
              borderRadius: 24,
              paddingVertical: 26,
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: 16,
            }}
          >

            <Text
              style={{
                color: '#063b3b',
                fontSize: 20,
                fontWeight: '800',
              }}
            >
              {item}
            </Text>

          </View>
        ))}

      </View>

    </View>
  );
}