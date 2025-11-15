import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { useAuth } from '@hooks/useAuth';
import { theme } from '@theme/index';
import { logger } from '@utils/logger';
import { LoadingIndicator } from '@components/common';

const App: React.FC = () => {
  const { isLoading, isAuthenticated } = useAuth();

  useEffect(() => {
    logger.info('App initialized', { isAuthenticated });
  }, [isAuthenticated]);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
  });

  if (isLoading) {
    return (
      <View style={styles.container}>
        <LoadingIndicator fullScreen text="Loading..." />
      </View>
    );
  }

  // TODO: Implement navigation based on auth state
  // For now, return a placeholder
  return (
    <View style={styles.container}>
      <LoadingIndicator fullScreen text="Initializing..." />
    </View>
  );
};

export default App;
