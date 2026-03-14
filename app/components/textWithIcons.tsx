import { View, Text } from 'react-native';
import React from 'react';
import { Icon } from 'react-native-paper';

const TextWithIcons = ({ data, valueData }: { data: any; valueData: string }) => {
  const icolor: string = data.iconColor || '#E8E7AB';
  const iName: string = data.icoName || 'store-alert';
  const fColor: string = data.fontColor || '#E8E7AB';
  const ctext: string = data.text || 'sample text';
  const valColor: string = data.valueColor || '#E8E7AB';

  return (
    <View className="flex flex-row items-baseline">
      <View className="flex flex-row w-1/2 items-baseline">
        <Icon source={iName} size={28} color={icolor} />
        <Text className="font-bold text-xl pl-1 " style={{ color: fColor }}>
          {ctext}
        </Text>
      </View>
      <View className="flex flex-row pl-2">
        <Text className="font-bold text-xl px-2" style={{ color: valColor }}>
         -  {valueData}
        </Text>
      </View>
    </View>
  );
};

export default TextWithIcons;
