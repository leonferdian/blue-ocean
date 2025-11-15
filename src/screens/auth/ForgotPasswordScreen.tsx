import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Button, Input, Card, LoadingIndicator } from '@components/common';
import { theme } from '@theme/index';
import { useAuth } from '@hooks/useAuth';
import { logger } from '@utils/logger';
import { ROUTES } from '@constants/index';

interface ForgotPasswordScreenProps {
  navigation?: {
    navigate: (route: string, params?: any) => void;
    goBack: () => void;
  };
}

export const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({
  navigation,
}) => {
  const { resetPassword, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [emailSent, setEmailSent] = useState(false);

  const validateEmail = (): boolean => {
    if (!email.trim()) {
      setError('Email is required');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address');
      return false;
    }
    setError('');
    return true;
  };

  const handleResetPassword = async () => {
    if (!validateEmail()) {
      return;
    }

    try {
      await resetPassword(email);
      setEmailSent(true);
      logger.info('Password reset email sent', { email });
    } catch (error: any) {
      logger.error('Password reset failed', error);
      Alert.alert(
        'Error',
        error.message || 'Failed to send reset email. Please try again.',
        [{ text: 'OK' }]
      );
    }
  };

  const handleBackToLogin = () => {
    navigation?.navigate(ROUTES.LOGIN);
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    scrollContent: {
      flexGrow: 1,
      justifyContent: 'center',
      padding: theme.spacing.xl,
    },
    card: {
      width: '100%',
      maxWidth: 400,
      alignSelf: 'center',
    },
    title: {
      fontSize: theme.typography.fontSize['3xl'],
      fontWeight: '700',
      color: theme.colors.text,
      marginBottom: theme.spacing.xs,
      textAlign: 'center',
    },
    subtitle: {
      fontSize: theme.typography.fontSize.base,
      color: theme.colors.textSecondary,
      marginBottom: theme.spacing.xl,
      textAlign: 'center',
      lineHeight: 24,
    },
    successMessage: {
      fontSize: theme.typography.fontSize.base,
      color: theme.colors.success,
      marginBottom: theme.spacing.lg,
      textAlign: 'center',
      lineHeight: 24,
    },
    form: {
      marginBottom: theme.spacing.lg,
    },
    input: {
      marginBottom: theme.spacing.lg,
    },
    button: {
      marginBottom: theme.spacing.md,
    },
    backContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginTop: theme.spacing.lg,
    },
    backText: {
      fontSize: theme.typography.fontSize.base,
      color: theme.colors.textSecondary,
    },
    backLink: {
      fontSize: theme.typography.fontSize.base,
      color: theme.colors.primary,
      fontWeight: '600',
      marginLeft: theme.spacing.xs,
    },
  });

  if (isLoading) {
    return <LoadingIndicator fullScreen text="Sending reset email..." />;
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Card style={styles.card}>
          <Text style={styles.title}>Reset Password</Text>
          <Text style={styles.subtitle}>
            {emailSent
              ? 'Check your email for password reset instructions.'
              : 'Enter your email address and we'll send you instructions to reset your password.'}
          </Text>

          {emailSent ? (
            <View>
              <Text style={styles.successMessage}>
                We've sent a password reset link to {email}. Please check your inbox and follow
                the instructions.
              </Text>
              <Button
                title="Back to Login"
                onPress={handleBackToLogin}
                fullWidth
                style={styles.button}
              />
            </View>
          ) : (
            <View style={styles.form}>
              <Input
                label="Email"
                placeholder="Enter your email"
                value={email}
                onChangeText={(value) => {
                  setEmail(value);
                  if (error) setError('');
                }}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                error={error}
                style={styles.input}
              />

              <Button
                title="Send Reset Link"
                onPress={handleResetPassword}
                fullWidth
                style={styles.button}
              />

              <View style={styles.backContainer}>
                <Text style={styles.backText}>Remember your password?</Text>
                <TouchableOpacity onPress={handleBackToLogin}>
                  <Text style={styles.backLink}>Sign In</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </Card>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};



