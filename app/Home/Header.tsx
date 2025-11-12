// taoo/app/Home/Header.tsx
import React from 'react';
import { View, Text, TextInput, TouchableOpacity, Image } from 'react-native';
import { Search, User } from 'lucide-react-native';
import { useLanguage } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';

interface HeaderProps {
  points: number;
  onAccountClick?: () => void;
  onPointsClick?: () => void;
}

export default function Header({ points, onAccountClick, onPointsClick }: HeaderProps) {
  const { t } = useLanguage();
  const { theme } = useTheme();
  
  return (
    <View style={{
      backgroundColor: theme === 'dark' ? '#1f2937' : '#ffffff',
      padding: 16,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
    }}>
      <View style={{ 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: 16 
      }}>
        <TouchableOpacity
          onPress={onAccountClick}
          style={{
            width: 40,
            height: 40,
            backgroundColor: theme === 'dark' ? '#374151' : '#f3f4f6',
            borderRadius: 20,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 4,
            borderColor: '#fbbf24',
          }}
        >
          <User size={20} color={theme === 'dark' ? '#d1d5db' : '#4b5563'} />
        </TouchableOpacity>
        
        <Image 
          source={theme === 'dark' ? require('../../assets/taoo_white.png') : require('../../assets/taoo_black1.png')}
          style={{ width: 80, height: 30, resizeMode: 'contain' }}
        />
        
        <TouchableOpacity 
          onPress={onPointsClick}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: theme === 'dark' ? '#713f12' : '#fef3c7',
            paddingHorizontal: 12,
            paddingVertical: 4,
            borderRadius: 20,
          }}
        >
          <Text style={{ 
            fontWeight: '600', 
            color: theme === 'dark' ? '#e5e7eb' : '#1f2937',
          }}>
            {points.toLocaleString()}
          </Text>
          <View style={{ marginLeft: 4 }}>
            <Image 
              source={require('../../assets/coin.png')}
              style={{ width: 16, height: 16 }}
            />
          </View>
        </TouchableOpacity>
      </View>
      
      <View style={{ position: 'relative' }}>
        <View style={{ position: 'absolute', left: 12, top: 12, zIndex: 10 }}>
          <Search size={20} color="#9ca3af" />
        </View>
        <TextInput
          placeholder={t('header.search') || "Rechercher..."}
          placeholderTextColor="#9ca3af"
          style={{
            width: '100%',
            paddingLeft: 40,
            paddingRight: 16,
            paddingVertical: 12,
            backgroundColor: theme === 'dark' ? '#374151' : '#f3f4f6',
            color: theme === 'dark' ? '#e5e7eb' : '#000000',
            borderRadius: 8,
            borderWidth: 0,
          }}
        />
      </View>
    </View>
  );
}