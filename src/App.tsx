import { SnippetProvider } from './context/SnippetContext';
import { Toaster } from 'react-hot-toast';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <SnippetProvider>
      <Dashboard />
      <Toaster
        position="bottom-right"
        toastOptions={{
          className: '!bg-popover !text-popover-foreground !border !border-border !text-[13px] !rounded-xl !shadow-lg',
          success: { iconTheme: { primary: 'hsl(258 80% 65%)', secondary: 'white' } },
          error: { iconTheme: { primary: 'hsl(0 72% 55%)', secondary: 'white' } },
        }}
      />
    </SnippetProvider>
  );
}

export default App;
