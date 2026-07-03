import { MetricBlock } from './MetricBlock';

type RoundBlockProps = {
  round?: number;
};

export function RoundBlock({ round = 0 }: RoundBlockProps) {
  return <MetricBlock label="ROUND" value={round} />;
}
