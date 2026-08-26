import {
    Text,
    View,
} from 'react-native';

export default function FooterBanner() {

  return (

    <View
      style={{
        backgroundColor: '#063b3b',
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,

        paddingTop: 40,
        paddingBottom: 60,

        paddingHorizontal: 24,
      }}
    >

      {/* BRAND */}

      <Text
        style={{
          color: '#9acd32',
          fontSize: 16,
          fontWeight: '700',
          marginBottom: 12,
        }}
      >
        ARKASHINE
      </Text>

      <Text
        style={{
          color: '#ffffff',
          fontSize: 38,
          fontWeight: '900',
          lineHeight: 48,
          marginBottom: 18,
        }}
      >
        Restoring Land.
        Rewarding Farmers. 🌱
      </Text>

      <Text
        style={{
          color: '#dcfce7',
          fontSize: 17,
          lineHeight: 30,
          marginBottom: 30,
        }}
      >
        Building the future of
        regenerative agriculture,
        AI-powered sustainability,
        and verified carbon ecosystems.
      </Text>

      {/* METRICS */}

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}
      >

        <View>

          <Text
            style={{
              color: '#9acd32',
              fontSize: 30,
              fontWeight: '900',
              marginBottom: 8,
            }}
          >
            18.4T
          </Text>

          <Text
            style={{
              color: '#dcfce7',
            }}
          >
            CO₂ Removed
          </Text>

        </View>

        <View>

          <Text
            style={{
              color: '#9acd32',
              fontSize: 30,
              fontWeight: '900',
              marginBottom: 8,
            }}
          >
            1,820
          </Text>

          <Text
            style={{
              color: '#dcfce7',
            }}
          >
            Farmers
          </Text>

        </View>

        <View>

          <Text
            style={{
              color: '#9acd32',
              fontSize: 30,
              fontWeight: '900',
              marginBottom: 8,
            }}
          >
            94%
          </Text>

          <Text
            style={{
              color: '#dcfce7',
            }}
          >
            AI Score
          </Text>

        </View>

      </View>

    </View>
  );
}