import {
  Dimensions,
  Text,
  View,
} from 'react-native';

import {
  LineChart,
} from 'react-native-chart-kit';

export default function CarbonChart() {

  return (

    <View
      style={{
        marginHorizontal: 22,
        backgroundColor: '#ffffff',
        borderRadius: 30,
        paddingVertical: 24,
        marginBottom: 30,
      }}
    >

      <View
        style={{
          paddingHorizontal: 22,
          marginBottom: 20,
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
          Carbon Growth 📈
        </Text>

        <Text
          style={{
            color: '#6b7280',
            fontSize: 16,
            lineHeight: 26,
          }}
        >
          Verified carbon sequestration
          trend from regenerative farming.
        </Text>

      </View>

      <LineChart

        data={{
          labels: [
            'Jan',
            'Feb',
            'Mar',
            'Apr',
            'May',
            'Jun',
          ],

          datasets: [
            {
              data: [
                2,
                4,
                5,
                7,
                9,
                12,
              ],
            },
          ],
        }}

        width={
          Dimensions.get('window').width - 44
        }

        height={220}

        yAxisSuffix="T"

        chartConfig={{

          backgroundGradientFrom:
            '#ffffff',

          backgroundGradientTo:
            '#ffffff',

          decimalPlaces: 0,

          color: () => '#16a34a',

          labelColor: () => '#6b7280',

          propsForDots: {
            r: '6',
            strokeWidth: '2',
            stroke: '#16a34a',
          },
        }}

        bezier

        style={{
          borderRadius: 20,
        }}
      />

    </View>
  );
}