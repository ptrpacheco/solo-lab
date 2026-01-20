import { Dispatch, SetStateAction, useState } from 'react';
import { Text, TouchableOpacity, View, Modal, FlatList } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

type SelectOption = {
  label: string;
  value: string;
  icon?: string;
  color?: string;
};

type SelectInputProps = {
  label?: string;
  onChangeText?: Dispatch<SetStateAction<string>>;
  placeholder?: string;
  value?: string;
  width?: 'grow' | 'full';
  options?: SelectOption[];
  renderOption?: (option: SelectOption) => React.ReactNode;
};

export default function SelectInput({
  label,
  onChangeText,
  placeholder,
  value,
  width = 'full',
  options = [],
  renderOption,
}: SelectInputProps) {
  const [modalVisible, setModalVisible] = useState(false);

  const selectedOption = options.find((opt) => opt.value === value);

  const handleSelect = (optionValue: string) => {
    onChangeText?.(optionValue);
    setModalVisible(false);
  };

  const widthClass = width === 'grow' ? 'flex-1' : 'w-full';

  return (
    <View className={`flex flex-col gap-2 ${widthClass}`}>
      {label && <Text className="font-poppins-light text-sm text-black">{label}</Text>}
      
      <TouchableOpacity
        onPress={() => setModalVisible(true)}
        className={`h-12 flex-row items-center justify-between rounded-lg border border-gray-50 bg-white px-3 shadow-lg`}
      >
        {selectedOption ? (
          <View className="flex-row items-center gap-2">
            {selectedOption.icon && (
              <Ionicons 
                name={selectedOption.icon as any} 
                size={20} 
                color={selectedOption.color || '#000'} 
              />
            )}
            {selectedOption.color && !selectedOption.icon && (
              <View 
                className="h-6 w-6 rounded-full border border-gray-200" 
                style={{ backgroundColor: selectedOption.color }}
              />
            )}
            <Text className="font-inter-regular text-sm text-black">
              {selectedOption.label}
            </Text>
          </View>
        ) : (
          <Text className="font-inter-regular text-sm text-gray-300">
            {placeholder}
          </Text>
        )}
        <Ionicons name="chevron-down" size={20} color="#9CA3AF" />
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity
          className="flex-1 bg-black/50"
          activeOpacity={1}
          onPress={() => setModalVisible(false)}
        >
          <View className="flex-1 items-center justify-center p-4">
            <TouchableOpacity
              activeOpacity={1}
              className="w-full max-w-md rounded-xl bg-white p-4"
              onPress={(e) => e.stopPropagation()}
            >
              <View className="mb-4 flex-row items-center justify-between">
                <Text className="font-poppins-semibold text-lg text-black">
                  {label || 'Selecione uma opção'}
                </Text>
                <TouchableOpacity onPress={() => setModalVisible(false)}>
                  <Ionicons name="close" size={24} color="#000" />
                </TouchableOpacity>
              </View>

              <FlatList
                data={options}
                keyExtractor={(item) => item.value}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    onPress={() => handleSelect(item.value)}
                    className={`flex-row items-center gap-3 rounded-lg p-3 ${
                      value === item.value ? 'bg-green-50' : 'bg-white'
                    }`}
                  >
                    {renderOption ? (
                      renderOption(item)
                    ) : (
                      <>
                        {item.icon && (
                          <Ionicons 
                            name={item.icon as any} 
                            size={24} 
                            color={item.color || '#000'} 
                          />
                        )}
                        {item.color && !item.icon && (
                          <View 
                            className="h-8 w-8 rounded-full border-2 border-gray-200" 
                            style={{ backgroundColor: item.color }}
                          />
                        )}
                        <Text className="font-inter-regular text-sm text-black flex-1">
                          {item.label}
                        </Text>
                        {value === item.value && (
                          <Ionicons name="checkmark" size={20} color="#317A1A" />
                        )}
                      </>
                    )}
                  </TouchableOpacity>
                )}
                ItemSeparatorComponent={() => <View className="h-2" />}
                style={{ maxHeight: 400 }}
              />
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}