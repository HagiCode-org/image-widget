import { Box, Button, Column, Image, Row, Text } from '@expo/ui/jetpack-compose';
import { fillMaxSize, fillMaxWidth, height, paddingAll } from '@expo/ui/jetpack-compose/modifiers';
import { createWidget } from 'expo-widgets';

export type QrWidgetProps = {
  index: number;
  labels: string[];
  uris: string[];
};

// Everything the widget needs lives inside the function: module scope is not serialized.
const QrWidget = (props: QrWidgetProps) => {
  'widget';
  const count = props.uris.length;
  if (count === 0) {
    return (
      <Box modifiers={[fillMaxSize(), paddingAll(8)]}>
        <Text>Open the app once</Text>
      </Box>
    );
  }
  const index = ((props.index % count) + count) % count;
  const next = () => ({ ...props, index: (index + 1) % count });
  const prev = () => ({ ...props, index: (index - 1 + count) % count });
  return (
    <Column modifiers={[fillMaxSize(), paddingAll(6)]}>
      <Image source={{ uri: props.uris[index] }} contentScale="fit" modifiers={[fillMaxWidth(), height(110)]} />
      <Row>
        <Button onClick={prev}>
          <Text>{'<'}</Text>
        </Button>
        <Text>{props.labels[index]}</Text>
        <Button onClick={next}>
          <Text>{'>'}</Text>
        </Button>
      </Row>
    </Column>
  );
};

export default createWidget('QrWidget', QrWidget, { index: 0, labels: [], uris: [] } as QrWidgetProps);
