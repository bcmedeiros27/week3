import Box from './components/Box';
import Text from './components/Text';
import Button from './components/Button';
import './App.css';

function MyAwesomeComponent() {
  function showAlert() {
    alert('Button clicked!');
  }

  return (
    <Box size="medium">
      <Text size="medium" color="blue">
        My really Awesome Component
      </Text>

      <Button color="blue" onClick={showAlert}>
        Click Me
      </Button>
    </Box>
  );
}

function App() {
  return (
    <div className="app">
      <MyAwesomeComponent />
    </div>
  );
}

export default App;