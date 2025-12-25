import { SnippetProvider } from './context/SnippetContext';
import { Toaster } from 'react-hot-toast';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <SnippetProvider>
      <Dashboard />
      <Toaster position="bottom-right" />
    </SnippetProvider>
  );
}

export default App;
