import { Text, View } from 'react-native';

import { metricBlockStyles } from '../../styles/blockStyles';

type MetricBlockProps = {
  label: string;
  value?: number | string;
};

export function MetricBlock({ label, value = 0 }: MetricBlockProps) {
  return (
    <View style={metricBlockStyles.container}>
      <Text style={metricBlockStyles.text}>
        {label} {value}
      </Text>
    </View>
  );
}
