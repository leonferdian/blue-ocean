import { AppRegistry } from 'react-native';
import App from './src/App';
import { ErrorBoundary } from './src/components/common/ErrorBoundary';
import { name as appName } from './package.json';

const AppWithErrorBoundary = () => (
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);

AppRegistry.registerComponent(appName, () => AppWithErrorBoundary);



