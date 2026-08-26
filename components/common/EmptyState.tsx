import {
    Text,
    View,
} from 'react-native';

export default function EmptyState({

  emoji = '🌱',

  title = 'No Data Found',

  subtitle =
    'No information available yet.',
}: any) {

  return (

    <View
      style={{

        justifyContent: 'center',

        alignItems: 'center',

        padding: 40,
      }}
    >

      <Text
        style={{
          fontSize: 70,
          marginBottom: 20,
        }}
      >
        {emoji}
      </Text>

      <Text
        style={{

          fontSize: 30,

          fontWeight: '800',

          color: '#14532d',

          marginBottom: 16,

          textAlign: 'center',
        }}
      >
        {title}
      </Text>

      <Text
        style={{

          fontSize: 18,

          lineHeight: 32,

          color: '#6b7280',

          textAlign: 'center',
        }}
      >
        {subtitle}
      </Text>

    </View>
  );
}