import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  KeyboardAvoidingView,
  Platform
  ,Image
} from 'react-native';
import { ChevronLeft, Phone, Shield, Check, AlertCircle } from 'lucide-react-native';
import { useLanguage } from '../contexts/LanguageContext';

interface AuthPageProps {
  onAuthSuccess: (userData: any) => void;
  onBack?: () => void;
}

export default function AuthPage({ onAuthSuccess, onBack }: AuthPageProps) {
  const { t } = useLanguage();
  const [step, setStep] = useState<'phone' | 'otp' | 'profile'>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [resendTimer, setResendTimer] = useState(0);
  const [isNewUser, setIsNewUser] = useState(false);

  // Timer for resend OTP
  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const formatPhoneNumber = (value: string) => {
    const digits = value.replace(/\D/g, '');
    
    if (digits.length <= 3) return `+216 ${digits}`;
    if (digits.length <= 5) return `+216 ${digits.slice(3, 5)} ${digits.slice(5)}`;
    if (digits.length <= 8) return `+216 ${digits.slice(3, 5)} ${digits.slice(5, 8)} ${digits.slice(8)}`;
    return `+216 ${digits.slice(3, 5)} ${digits.slice(5, 8)} ${digits.slice(8, 11)}`;
  };

  const handlePhoneSubmit = async () => {
    if (phoneNumber.replace(/\D/g, '').length < 11) {
      setError('Please enter a valid Tunisian phone number');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      const userExists = Math.random() > 0.5;
      setIsNewUser(!userExists);
      setStep('otp');
      setResendTimer(60);
    } catch (err) {
      setError('Failed to send OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
  };

  const handleOtpSubmit = async () => {
    
    const otpCode = otp.map(d => d.replace(/\D/g, '')).join('');
    if (otpCode.length !== 4) {
      setError('Please enter the complete 4-digit code');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      if (otpCode === '1234') {
        if (isNewUser) {
          setStep('profile');
        } else {
          const userData = {
            id: 'user_123',
            phone: phoneNumber,
            firstName: 'Existing',
            lastName: 'User',
            level: 'basic',
            points: 13614,
            accountComplited: 90,
            monthlyLimit: 2000,
            usedThisMonth: 650,
            availableLimit: 1350,
            maxSplitMonths: 6,
            accountAgeDays: 360,
            interests: ["fashion", "tech", "gaming", "travel"],
            language: "en",
            referralCode: "SLIM1234",
            isNewUser: false
          };
          onAuthSuccess(userData);
        }
      } else {
        setError(t('auth.invalidCode') || 'Invalid verification code. Please try again.');
      }
    } catch (err) {
      setError(t('auth.verificationFailed') || 'Verification failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleProfileSubmit = async () => {
    if (!firstName.trim() || !lastName.trim()) {
      setError('Please enter your first and last name');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const userData = {
        id: 'user_new_123',
        phone: phoneNumber,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        level: 'basic',
        points: 13614,
        accountComplited: 90,
        monthlyLimit: 2000,
        usedThisMonth: 650,
        availableLimit: 1350,
        maxSplitMonths: 6,
        accountAgeDays: 360,
        interests: ["fashion", "tech", "gaming", "travel"],
        language: "en",
        referralCode: "SLIM1234",
        isNewUser: true
      };
      
      onAuthSuccess(userData);
    } catch (err) {
      setError('Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendTimer > 0) return;
    
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setResendTimer(60);
      setError('');
    } catch (err) {
      setError('Failed to resend code. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const renderPhoneStep = () => (
    <View style={styles.stepContainer}>
      <View style={styles.iconContainer}>
        <View style={[styles.circle, { backgroundColor: '#FEF3C7' }]}>
          <Phone size={40} color="#D97706" />
        </View>
        <Text style={styles.title}>
          {t('auth.welcomeToTaoo') || 'Welcome to TAOO'}
        </Text>
        <Text style={styles.subtitle}>
          {t('auth.enterPhone')}
        </Text>
      </View>

      <View style={styles.formContainer}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            {t('auth.phoneNumber')}
          </Text>
          <TextInput
            style={styles.textInput}
            value={phoneNumber}
            onChangeText={(value) => setPhoneNumber(formatPhoneNumber(value))}
            placeholder="+216 XX XXX XXX"
            placeholderTextColor="#9CA3AF"
            keyboardType="phone-pad"
          />
        </View>

        {error ? (
          <View style={styles.errorContainer}>
            <AlertCircle size={20} color="#DC2626" />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}

        <TouchableOpacity
          style={[
            styles.button,
            (isLoading || phoneNumber.replace(/\D/g, '').length < 11) && styles.buttonDisabled
          ]}
          onPress={handlePhoneSubmit}
          disabled={isLoading || phoneNumber.replace(/\D/g, '').length < 11}
        >
          {isLoading ? (
            <ActivityIndicator size="small" color="#1F2937" />
          ) : (
            <Phone size={20} color="#1F2937" />
          )}
          <Text style={styles.buttonText}>
            {isLoading ? (t('auth.sending') || 'Sending...') : t('auth.sendCode')}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.infoContainer}>
        <Shield size={20} color="#2563EB" />
        <View style={styles.infoTextContainer}>
          <Text style={styles.infoTitle}>Your privacy is protected</Text>
          <Text style={styles.infoText}>
            We'll send you a 4-digit verification code via SMS. Standard messaging rates may apply.
          </Text>
        </View>
      </View>
    </View>
  );

  const renderOtpStep = () => (
    <View style={styles.stepContainer}>
      <View style={styles.iconContainer}>
        <View style={[styles.circle, { backgroundColor: '#D1FAE5' }]}>
          <Shield size={40} color="#059669" />
        </View>
        <Text style={styles.title}>
          {t('auth.verifyNumber')}
        </Text>
        <Text style={styles.subtitle}>
          {t('auth.codeSentTo')}
        </Text>
        <Text style={styles.phoneNumber}>{phoneNumber}</Text>
      </View>

      <View style={styles.formContainer}>
        <View style={styles.otpContainer}>
          <Text style={styles.label}>
            {t('auth.enterCode')}
          </Text>
          <View style={styles.otpInputsContainer}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                style={styles.otpInput}
                value={digit}
                onChangeText={(value) => handleOtpChange(index, value)}
                keyboardType="numeric"
                maxLength={1}
              />
            ))}
          </View>
        </View>

        {error ? (
          <View style={styles.errorContainer}>
            <AlertCircle size={20} color="#DC2626" />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}

        <TouchableOpacity
          style={[
            styles.button,
            (isLoading || otp.join('').length !== 4) && styles.buttonDisabled
          ]}
          onPress={handleOtpSubmit}
          disabled={isLoading || otp.join('').length !== 4}
        >
          {isLoading ? (
            <ActivityIndicator size="small" color="#1F2937" />
          ) : (
            <Check size={20} color="#1F2937" />
          )}
          <Text style={styles.buttonText}>
            {isLoading ? (t('auth.verifying') || 'Verifying...') : t('auth.verifyCode')}
          </Text>
        </TouchableOpacity>

        <View style={styles.resendContainer}>
          <TouchableOpacity
            onPress={handleResendOtp}
            disabled={resendTimer > 0 || isLoading}
          >
            <Text style={[
              styles.resendText,
              (resendTimer > 0 || isLoading) && styles.resendTextDisabled
            ]}>
              {resendTimer > 0 
                ? `${t('auth.resendIn') || 'Resend code in'} ${resendTimer}s` 
                : t('auth.resendCode')
              }
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.noteContainer}>
        <Text style={styles.noteText}>
          {t('auth.testCode')}
        </Text>
      </View>
    </View>
  );

  const renderProfileStep = () => (
    <View style={styles.stepContainer}>
      <View style={styles.iconContainer}>
        <View style={[styles.circle, { backgroundColor: '#FEF3C7' }]}>
          <Check size={40} color="#D97706" />
        </View>
        <Text style={styles.title}>
          {t('auth.completeProfile')}
        </Text>
        <Text style={styles.subtitle}>
          {t('auth.tellUsAboutYou') || 'Tell us a bit about yourself to get started'}
        </Text>
      </View>

      <View style={styles.formContainer}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            {t('auth.firstName')}
          </Text>
          <TextInput
            style={styles.textInput}
            value={firstName}
            onChangeText={setFirstName}
            placeholder={t('auth.enterFirstName') || 'Enter your first name'}
            placeholderTextColor="#9CA3AF"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            {t('auth.lastName')}
          </Text>
          <TextInput
            style={styles.textInput}
            value={lastName}
            onChangeText={setLastName}
            placeholder={t('auth.enterLastName') || 'Enter your last name'}
            placeholderTextColor="#9CA3AF"
          />
        </View>

        {error ? (
          <View style={styles.errorContainer}>
            <AlertCircle size={20} color="#DC2626" />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}

        <TouchableOpacity
          style={[
            styles.button,
            (isLoading || !firstName.trim() || !lastName.trim()) && styles.buttonDisabled
          ]}
          onPress={handleProfileSubmit}
          disabled={isLoading || !firstName.trim() || !lastName.trim()}
        >
          {isLoading ? (
            <ActivityIndicator size="small" color="#1F2937" />
          ) : (
            <Check size={20} color="#1F2937" />
          )}
          <Text style={styles.buttonText}>
            {isLoading 
              ? (t('auth.creatingAccount') || 'Creating Account...') 
              : (t('auth.completeRegistration') || 'Complete Registration')
            }
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.successContainer}>
        <Check size={20} color="#059669" />
        <View style={styles.infoTextContainer}>
          <Text style={styles.successTitle}>
            {t('auth.welcomeBonusTitle') || 'Welcome bonus!'}
          </Text>
          <Text style={styles.successText}>
            {t('auth.welcomeBonus')}
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            {onBack && (
              <TouchableOpacity onPress={onBack} style={styles.backButton}>
                <ChevronLeft size={24} color="#374151" />
              </TouchableOpacity>
            )}
            <View style={styles.logoContainer}>
             <Image 
            source={require('../assets/taoo_black 1.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
            </View>
          </View>
        </View>

        {/* Progress Indicator */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[
              styles.progressDot,
              step === 'phone' && styles.progressDotActive
            ]} />
            <View style={[
              styles.progressLine,
              step !== 'phone' && styles.progressLineActive
            ]} />
            <View style={[
              styles.progressDot,
              step === 'otp' && styles.progressDotActive
            ]} />
            {isNewUser && (
              <>
                <View style={[
                  styles.progressLine,
                  step === 'profile' && styles.progressLineActive
                ]} />
                <View style={[
                  styles.progressDot,
                  step === 'profile' && styles.progressDotActive
                ]} />
              </>
            )}
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {step === 'phone' && renderPhoneStep()}
          {step === 'otp' && renderOtpStep()}
          {step === 'profile' && renderProfileStep()}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    padding: 8,
    marginRight: 16,
  },
  logoContainer: {
    flex: 1,
    alignItems: 'center',
  },
  logoText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  progressContainer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  progressBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#D1D5DB',
  },
  progressDotActive: {
    backgroundColor: '#FACC15',
  },
  progressLine: {
    width: 32,
    height: 2,
    backgroundColor: '#D1D5DB',
  },
  progressLineActive: {
    backgroundColor: '#FACC15',
  },
  content: {
    padding: 24,
  },
  stepContainer: {
    gap: 24,
  },
  iconContainer: {
    alignItems: 'center',
  },
  circle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
  },
  phoneNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    textAlign: 'center',
  },
  formContainer: {
    gap: 16,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  textInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
  },
  logoImage: {
  width: 80,
  height: 30,
},
  otpContainer: {
    gap: 16,
    alignItems: 'center',
  },
  otpInputsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  otpInput: {
    width: 48,
    height: 48,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
    backgroundColor: '#FFFFFF',
  },
  button: {
    backgroundColor: '#FACC15',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    gap: 8,
  },
  buttonDisabled: {
    backgroundColor: '#D1D5DB',
  },
  buttonText: {
    color: '#1F2937',
    fontSize: 16,
    fontWeight: 'bold',
  },
  errorContainer: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: 8,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  errorText: {
    color: '#DC2626',
    fontSize: 14,
  },
  infoContainer: {
    backgroundColor: '#DBEAFE',
    borderWidth: 1,
    borderColor: '#93C5FD',
    borderRadius: 8,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  successContainer: {
    backgroundColor: '#D1FAE5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    borderRadius: 8,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E40AF',
    marginBottom: 4,
  },
  infoText: {
    fontSize: 14,
    color: '#1E40AF',
  },
  successTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#065F46',
    marginBottom: 4,
  },
  successText: {
    fontSize: 14,
    color: '#065F46',
  },
  resendContainer: {
    alignItems: 'center',
  },
  resendText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#2563EB',
  },
  resendTextDisabled: {
    color: '#9CA3AF',
  },
  noteContainer: {
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    padding: 16,
  },
  noteText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
});