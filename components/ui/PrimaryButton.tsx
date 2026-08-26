import {
    Text,
    TouchableOpacity,
} from 'react-native';

export default function PrimaryButton({

  title,

  onPress,

  backgroundColor = '#16a34a',

}: any) {

  return (

    <TouchableOpacity

      activeOpacity={0.9}

      onPress={onPress}

      style={{

        backgroundColor,

        height: 68,

        borderRadius: 24,

        justifyContent: 'center',

        alignItems: 'center',

        shadowColor: '#000',

        shadowOpacity: 0.08,

        shadowRadius: 10,

        shadowOffset: {
          width: 0,
          height: 6,
        },

        elevation: 5,
      }}
    >

      <Text
        style={{
          color: '#ffffff',

          fontSize: 20,

          fontWeight: '900',
        }}
      >
        {title}
      </Text>

    </TouchableOpacity>
  );
}