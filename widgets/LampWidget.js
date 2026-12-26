// Lykta-widget: Hjem-skjerm og låseskjerm (iOS 17+). expo-widgets + @expo/ui (MIT).
// Knappene oppdaterer widgeten med en gang. Appen speiler trykket til lamp-tabellen
// når den er i live (addUserInteractionListener).
import { Button, HStack, Text, VStack } from '@expo/ui/swift-ui';
import { containerBackground, font } from '@expo/ui/swift-ui/modifiers';
import { createWidget } from 'expo-widgets';

const LampWidget = (props, environment) => {
  'widget';
  const on = !!props.on;
  const title = props.title || 'Lykta';
  const status = on ? (props.onLabel || 'På') : (props.offLabel || 'Av');
  const family = environment && environment.widgetFamily;
  const lock = family === 'accessoryCircular' || family === 'accessoryRectangular' || family === 'accessoryInline';

  if (family === 'accessoryInline') {
    return <Text>{title + ' · ' + status}</Text>;
  }
  if (family === 'accessoryCircular') {
    return (
      <VStack>
        <Text modifiers={[font({ weight: 'bold', size: 18 })]}>{on ? '💡' : '🌑'}</Text>
      </VStack>
    );
  }

  const body = (
    <VStack modifiers={lock ? [] : [containerBackground('#1a140c', 'widget')]}>
      <Text modifiers={[font({ weight: 'bold', size: 16 })]}>{title}</Text>
      <Text>{(on ? '💡 ' : '🌑 ') + status}</Text>
      <HStack>
        <Button label={on ? (props.offLabel || 'Av') : (props.onLabel || 'På')} target="toggle"
          onPress={() => ({ ...props, on: !on, mode: on ? props.mode : (props.mode || 'calm') })} />
        <Button label={props.nightLabel || 'Nattlys'} target="night"
          onPress={() => ({ ...props, on: true, mode: 'night' })} />
      </HStack>
    </VStack>
  );
  return body;
};

export default createWidget('LampWidget', LampWidget, {
  on: false, mode: 'calm', title: 'Lykta', onLabel: 'På', offLabel: 'Av', nightLabel: 'Nattlys',
});
