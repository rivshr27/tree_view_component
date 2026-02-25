import './App.css';
import { TreeView } from './components/TreeView';
import { TreeViewProvider } from './utils/TreeViewContext';
import { mockTreeData } from './data/mockData';

const App: React.FC = () => {
  return (
    <TreeViewProvider initialData={mockTreeData}>
      <div className="app-container">
        <header className="app-header">
          <h1>Tree View Component</h1>
          <p className="subtitle">Fully functional Tree View with Drag & Drop, Lazy Loading, and more</p>
        </header>
        <main className="app-main">
          <TreeView className="tree-view-demo" />




        </main>
      </div>
    </TreeViewProvider>
  );
}

export default App;
