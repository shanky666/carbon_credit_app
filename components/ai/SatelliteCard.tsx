import {
    Image,
    Text,
    View,
} from 'react-native';

export default function SatelliteCard() {

  return (

    <View
      style={{
        paddingHorizontal: 22,
        marginBottom: 34,
      }}
    >

      <Text
        style={{
          color: '#063b3b',
          fontSize: 30,
          fontWeight: '900',
          marginBottom: 18,
        }}
      >
        Satellite Intelligence
      </Text>

      <View
        style={{
          borderRadius: 34,
          overflow: 'hidden',
          backgroundColor: '#063b3b',
        }}
      >

        {/* MAP IMAGE */}

        <Image
          source={{
            uri:
              'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa',
          }}

          style={{
            width: '100%',
            height: 240,
          }}
        />

        {/* OVERLAY */}

        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,

            backgroundColor:
              'rgba(6,59,59,0.35)',
          }}
        />

        {/* CONTENT */}

        <View
          style={{
            padding: 24,
          }}
        >

          <Text
            style={{
              color: '#9acd32',
              fontSize: 16,
              marginBottom: 10,
            }}
          >
            LIVE AI MONITORING
          </Text>

          <Text
            style={{
              color: '#ffffff',
              fontSize: 30,
              fontWeight: '900',
              marginBottom: 16,
            }}
          >
            Regenerative Farm Tracking 🛰️
          </Text>

          <Text
            style={{
              color: '#dcfce7',
              fontSize: 16,
              lineHeight: 28,
              marginBottom: 24,
            }}
          >
            AI-powered satellite systems
            monitor vegetation health,
            soil moisture,
            and sustainability indicators.
          </Text>

          {/* STATS */}

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          >

            {[
              ['Vegetation', 'Healthy'],
              ['Moisture', '74%'],
              ['AI Score', '94%'],
            ].map((item, index) => (

              <View
                key={index}
                style={{
                  backgroundColor:
                    'rgba(255,255,255,0.12)',

                  borderRadius: 20,

                  paddingHorizontal: 16,
                  paddingVertical: 12,
                }}
              >

                <Text
                  style={{
                    color: '#9acd32',
                    marginBottom: 6,
                    fontSize: 13,
                  }}
                >
                  {item[0]}
                </Text>

                <Text
                  style={{
                    color: '#ffffff',
                    fontWeight: '800',
                    fontSize: 16,
                  }}
                >
                  {item[1]}
                </Text>

              </View>
            ))}

          </View>

        </View>

      </View>

    </View>
  );
}