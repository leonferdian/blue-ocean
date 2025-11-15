import React, { useEffect } from 'react';
import {
  View,
  Modal as RNModal,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  ViewStyle,
  KeyboardAvoidingView,
  Platform,
  Text,
} from 'react-native';
import { theme } from '@theme/index';

interface ModalProps {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  showCloseButton?: boolean;
  animationType?: 'none' | 'slide' | 'fade';
  transparent?: boolean;
  style?: ViewStyle;
  contentStyle?: ViewStyle;
  dismissible?: boolean;
}

export const Modal: React.FC<ModalProps> = ({
  visible,
  onClose,
  children,
  title,
  showCloseButton = true,
  animationType = 'fade',
  transparent = true,
  style,
  contentStyle,
  dismissible = true,
}) => {
  const styles = StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: transparent ? theme.colors.overlay : theme.colors.white,
      justifyContent: 'center',
      alignItems: 'center',
    },
    container: {
      backgroundColor: theme.colors.white,
      borderRadius: theme.borderRadius.xl,
      padding: theme.spacing.xl,
      width: '90%',
      maxWidth: 500,
      maxHeight: '80%',
      ...theme.shadows.xl,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: theme.spacing.lg,
    },
    title: {
      fontSize: theme.typography.fontSize.xl,
      fontWeight: '700',
      color: theme.colors.text,
      flex: 1,
    },
    titleContainer: {
      flex: 1,
    },
    closeButton: {
      padding: theme.spacing.sm,
      marginLeft: theme.spacing.md,
    },
    closeButtonText: {
      fontSize: theme.typography.fontSize.xl,
      color: theme.colors.textSecondary,
      fontWeight: '600',
    },
    content: {
      flex: 1,
    },
  });

  useEffect(() => {
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      if (visible) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = 'unset';
      }
      return () => {
        document.body.style.overflow = 'unset';
      };
    }
  }, [visible]);

  return (
    <RNModal
      visible={visible}
      transparent={transparent}
      animationType={animationType}
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.overlay}
      >
        <TouchableWithoutFeedback onPress={dismissible ? onClose : undefined}>
          <View style={styles.overlay}>
            <TouchableWithoutFeedback onPress={(e) => e.stopPropagation()}>
              <View style={[styles.container, style]}>
                {(title || showCloseButton) && (
                  <View style={styles.header}>
                    {title && (
                      <View style={styles.titleContainer}>
                        <Text style={styles.title}>{title}</Text>
                      </View>
                    )}
                    {showCloseButton && (
                      <TouchableOpacity
                        onPress={onClose}
                        style={styles.closeButton}
                        accessibilityLabel="Close modal"
                        accessibilityRole="button"
                      >
                        <Text style={styles.closeButtonText}>×</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                )}
                <View style={[styles.content, contentStyle]}>{children}</View>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </RNModal>
  );
};

