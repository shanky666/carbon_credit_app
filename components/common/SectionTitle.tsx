import {
    Text,
    View,
} from 'react-native';

export default function SectionTitle({

  title,

  subtitle,

}: any) {

  return (

    <View
      style={{
        marginBottom: 24,
      }}
    >

      <Text
        style={{
          color: '#063b3b',

          fontSize: 34,

          fontWeight: '900',

          marginBottom: 8,
        }}
      >
        {title}
      </Text>

      {subtitle && (

        <Text
          style={{
            color: '#6b7280',

            fontSize: 16,

            lineHeight: 26,
          }}
        >
          {subtitle}
        </Text>
      )}

    </View>
  );
}