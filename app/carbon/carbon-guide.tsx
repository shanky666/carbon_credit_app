import {
  ScrollView,
  Text,
  View,
} from 'react-native';

const steps = [

  {
    title: 'Register Farm',
    desc:
      'Farmer adds land details, acreage, crop type, and farming practices.',
  },

  {
    title: 'AI Sustainability Analysis',
    desc:
      'AI checks soil health, irrigation, biodiversity, and sustainability score.',
  },

  {
    title: 'Satellite Verification',
    desc:
      'Satellite and GIS systems verify vegetation and land activity.',
  },

  {
    title: 'Government / FPO Validation',
    desc:
      'Authorized agencies validate farming activities and carbon practices.',
  },

  {
    title: 'Carbon Credits Generated',
    desc:
      'Verified emission reductions convert into tradable carbon credits.',
  },

  {
    title: 'Sell Credits',
    desc:
      'Credits are sold to companies in the carbon marketplace.',
  },

  {
    title: 'Farmer Gets Paid',
    desc:
      'Farmer receives income directly from carbon credit sales.',
  },
];

export default function CarbonGuide() {

  return (

    <ScrollView
      style={{
        flex: 1,
        backgroundColor: '#f4fff7',
      }}
      showsVerticalScrollIndicator={false}
    >

      {/* HERO */}

      <View
        style={{
          backgroundColor: '#063b3b',

          paddingTop: 70,
          paddingBottom: 40,
          paddingHorizontal: 24,

          borderBottomLeftRadius: 40,
          borderBottomRightRadius: 40,
        }}
      >

        <Text
          style={{
            color: '#9acd32',

            fontSize: 18,

            fontWeight: '800',

            marginBottom: 20,
          }}
        >
          FARMER EDUCATION
        </Text>

        <Text
          style={{
            color: '#ffffff',

            fontSize: 46,

            fontWeight: '900',

            lineHeight: 56,

            marginBottom: 20,
          }}
        >
          Carbon Credit Guide 🌍
        </Text>

        <Text
          style={{
            color: '#dcfce7',

            fontSize: 18,

            lineHeight: 30,
          }}
        >
          Learn how sustainable farming generates
          carbon credits and additional income.
        </Text>

      </View>

      {/* WHY */}

      <View
        style={{
          margin: 20,

          backgroundColor: '#ffffff',

          borderRadius: 30,

          padding: 24,
        }}
      >

        <Text
          style={{
            color: '#063b3b',

            fontSize: 28,

            fontWeight: '900',

            marginBottom: 20,
          }}
        >
          Why Carbon Farming?
        </Text>

        {[
          'Improve soil health',

          'Reduce chemical usage',

          'Save irrigation water',

          'Increase biodiversity',

          'Generate additional income',

          'Support climate change reduction',
        ].map((item, index) => (

          <View
            key={index}

            style={{
              flexDirection: 'row',

              marginBottom: 14,
            }}
          >

            <Text
              style={{
                color: '#16a34a',

                fontSize: 20,

                marginRight: 10,
              }}
            >
              ✓
            </Text>

            <Text
              style={{
                color: '#4b5563',

                fontSize: 17,

                flex: 1,

                lineHeight: 28,
              }}
            >
              {item}
            </Text>

          </View>
        ))}

      </View>

      {/* STEPS */}

      <View
        style={{
          paddingHorizontal: 20,
        }}
      >

        <Text
          style={{
            color: '#063b3b',

            fontSize: 34,

            fontWeight: '900',

            marginBottom: 24,
          }}
        >
          Step-by-Step Process ⚡
        </Text>

        {steps.map((item, index) => (

          <View

            key={index}

            style={{
              backgroundColor: '#ffffff',

              borderRadius: 30,

              padding: 24,

              marginBottom: 20,

              flexDirection: 'row',
            }}
          >

            <View
              style={{
                width: 52,
                height: 52,

                borderRadius: 20,

                backgroundColor: '#16a34a',

                justifyContent: 'center',
                alignItems: 'center',

                marginRight: 18,
              }}
            >

              <Text
                style={{
                  color: '#ffffff',

                  fontSize: 22,

                  fontWeight: '900',
                }}
              >
                {index + 1}
              </Text>

            </View>

            <View
              style={{
                flex: 1,
              }}
            >

              <Text
                style={{
                  color: '#063b3b',

                  fontSize: 22,

                  fontWeight: '800',

                  marginBottom: 10,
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
                {item.desc}
              </Text>

            </View>

          </View>
        ))}

      </View>

      {/* EARNING */}

      <View
        style={{
          margin: 20,

          backgroundColor: '#063b3b',

          borderRadius: 34,

          padding: 26,

          marginBottom: 60,
        }}
      >

        <Text
          style={{
            color: '#9acd32',

            fontSize: 18,

            marginBottom: 12,
          }}
        >
          2026–2027 MARKET ESTIMATE
        </Text>

        <Text
          style={{
            color: '#ffffff',

            fontSize: 34,

            fontWeight: '900',

            lineHeight: 44,

            marginBottom: 20,
          }}
        >
          Estimated Farmer Earnings 💰
        </Text>

        {[
          'Rice (AWD Farming): ₹4,000 – ₹12,000 / acre',

          'Millets: ₹5,000 – ₹10,000 / acre',

          'Agroforestry: ₹20,000+ annually',

          'Organic Farming: Higher premium pricing',

          'Carbon Credit Price: ₹700 – ₹1,000 per credit',
        ].map((item, index) => (

          <Text
            key={index}

            style={{
              color: '#dcfce7',

              fontSize: 17,

              lineHeight: 30,

              marginBottom: 10,
            }}
          >
            • {item}
          </Text>
        ))}

      </View>

    </ScrollView>
  );
}