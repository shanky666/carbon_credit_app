import {
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function ErrorState({

  onRetry,
}: any) {

  return (

    <View
      style={{

        flex: 1,

        justifyContent: 'center',

        alignItems: 'center',

        padding: 30,

        backgroundColor: '#ecfdf5',
      }}
    >

      <Text
        style={{
          fontSize: 70,
          marginBottom: 20,
        }}
      >
        ⚠️
      </Text>

      <Text
        style={{

          fontSize: 32,

          fontWeight: '900',

          color: '#14532d',

          marginBottom: 20,

          textAlign: 'center',
        }}
      >
        Connection Error
      </Text>

      <Text
        style={{

          fontSize: 18,

          lineHeight: 32,

          color: '#6b7280',

          textAlign: 'center',

          marginBottom: 30,
        }}
      >
        Unable to connect to
        AI climate services.
      </Text>

      <TouchableOpacity

        onPress={onRetry}

        style={{

          backgroundColor: '#16a34a',

          paddingHorizontal: 30,

          paddingVertical: 18,

          borderRadius: 100,
        }}
      >

        <Text
          style={{

            color: '#ffffff',

            fontWeight: '800',

            fontSize: 18,
          }}
        >
          Retry Connection
        </Text>

      </TouchableOpacity>

    </View>
  );
}