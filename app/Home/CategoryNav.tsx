import React from 'react';
import { View, ScrollView, TouchableOpacity, Text } from 'react-native';
import * as LucideIcons from 'lucide-react-native'; // ✅ Import global

export default function CategoryNav() {
  const categories = [
    { name: 'Vêtements', icon: 'Shirt' },
    { name: 'Beauté', icon: 'Palette' },
    { name: 'Maison & Cuisine', icon: 'Home' },
    { name: 'Technologie', icon: 'Smartphone' },
    { name: 'Voyage', icon: 'Car' },
    { name: 'Nourriture', icon: 'Utensils' },
    { name: 'Jeux', icon: 'Gamepad2' },
    { name: 'Santé', icon: 'Heart' },
  ];

  return (
    <View style={{ paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#fff' }}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ flexDirection: 'row', gap: 16 }}
      >
        {categories.map((category) => {
          // ✅ Correction ici
          const Icon = (LucideIcons as any)[category.icon];
          if (!Icon) return null;

          return (
            <TouchableOpacity
              key={category.name}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 8,
                paddingHorizontal: 16,
                paddingVertical: 8,
                borderRadius: 8,
                backgroundColor: 'transparent',
              }}
              activeOpacity={0.7}
            >
              <Icon size={20} color="#4b5563" />
              <Text style={{ color: '#374151', fontWeight: '500', fontSize: 14 }}>
                {category.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}
