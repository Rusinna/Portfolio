import 'bootstrap/dist/css/bootstrap.min.css';
import './styles.css';
import Portfolio from './Components/Portfolio';
import { LangProvider } from './i18n';

function App() {
  return (
    <LangProvider>
      <Portfolio />
    </LangProvider>
  );
}

export default App;