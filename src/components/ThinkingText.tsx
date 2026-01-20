import { useEffect, useState } from 'react';
import { Text } from 'react-native';

export default function ThinkingText() {
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => {
        if (prev === '...') return '';
        return prev + '.';
      });
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <Text className="font-poppins-italic text-gray-700">
      Pensando{dots}
    </Text>
  );
};