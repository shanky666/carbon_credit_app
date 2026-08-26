import { Text, View } from 'react-native';

type Props = {
  title: string;
  value: string;
};

export default function StatCard({
  title,
  value,
}: Props) {
  return (
    <View
      style={{
        backgroundColor: '#ffffff',
        borderRadius: 22,
        padding: 18,
        width: '48%',
        marginBottom: 16,
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 10,
        elevation: 4,
      }}
    >
      <Text
        style={{
          color: '#666',
          fontSize: 14,
        }}
      >
        {title}
      </Text>

      <Text
        style={{
          fontSize: 28,
          fontWeight: '700',
          color: '#16a34a',
          marginTop: 10,
        }}
      >
        {value}
      </Text>
    </View>
  );
}